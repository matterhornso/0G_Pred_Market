// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract PredictionMarket {
    enum MarketStatus { Active, Resolved, Cancelled }
    enum Outcome { None, Yes, No }

    struct Market {
        uint256 id;
        address creator;
        string question;
        string category;
        string imageHash; // 0G storage root hash
        uint256 endTime;
        uint256 createdAt;
        uint256 yesPool;
        uint256 noPool;
        uint256 totalVolume;
        MarketStatus status;
        Outcome resolvedOutcome;
    }

    struct Position {
        uint256 yesShares;
        uint256 noShares;
    }

    uint256 public constant VOLUME_THRESHOLD = 10_000 ether; // $10k in native token
    uint256 public constant BAN_DURATION = 24 hours;
    uint256 public constant VOLUME_WINDOW = 24 hours;
    uint256 public constant PLATFORM_FEE_BPS = 200; // 2%
    uint256 public constant MIN_BET = 0.001 ether;

    uint256 public marketCount;
    address public owner;

    mapping(uint256 => Market) public markets;
    mapping(uint256 => mapping(address => Position)) public positions;
    mapping(address => uint256) public bannedUntil;
    mapping(address => uint256) public lastMarketCreated;

    event MarketCreated(uint256 indexed id, address indexed creator, string question, uint256 endTime);
    event BetPlaced(uint256 indexed id, address indexed bettor, bool isYes, uint256 amount, uint256 shares);
    event MarketResolved(uint256 indexed id, Outcome outcome);
    event Claimed(uint256 indexed id, address indexed user, uint256 payout);
    event CreatorBanned(address indexed creator, uint256 bannedUntil);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function createMarket(
        string calldata question,
        string calldata category,
        string calldata imageHash,
        uint256 duration
    ) external returns (uint256) {
        require(block.timestamp >= bannedUntil[msg.sender], "Banned from creating markets");
        require(duration >= 1 hours && duration <= 90 days, "Invalid duration");

        uint256 id = marketCount++;
        markets[id] = Market({
            id: id,
            creator: msg.sender,
            question: question,
            category: category,
            imageHash: imageHash,
            endTime: block.timestamp + duration,
            createdAt: block.timestamp,
            yesPool: 0,
            noPool: 0,
            totalVolume: 0,
            status: MarketStatus.Active,
            resolvedOutcome: Outcome.None
        });

        lastMarketCreated[msg.sender] = block.timestamp;
        emit MarketCreated(id, msg.sender, question, block.timestamp + duration);
        return id;
    }

    function buy(uint256 marketId, bool isYes) external payable {
        Market storage m = markets[marketId];
        require(m.status == MarketStatus.Active, "Market not active");
        require(block.timestamp < m.endTime, "Market ended");
        require(msg.value >= MIN_BET, "Below min bet");

        uint256 fee = (msg.value * PLATFORM_FEE_BPS) / 10_000;
        uint256 amount = msg.value - fee;

        // CPMM-style share calculation
        uint256 shares;
        if (isYes) {
            shares = _calculateShares(amount, m.yesPool, m.noPool);
            m.yesPool += amount;
            positions[marketId][msg.sender].yesShares += shares;
        } else {
            shares = _calculateShares(amount, m.noPool, m.yesPool);
            m.noPool += amount;
            positions[marketId][msg.sender].noShares += shares;
        }

        m.totalVolume += msg.value;

        // Check if creator should be banned (market didn't hit threshold in 24h)
        _checkCreatorBan(marketId);

        emit BetPlaced(marketId, msg.sender, isYes, msg.value, shares);
    }

    function resolveMarket(uint256 marketId, Outcome outcome) external onlyOwner {
        Market storage m = markets[marketId];
        require(m.status == MarketStatus.Active, "Not active");
        require(outcome == Outcome.Yes || outcome == Outcome.No, "Invalid outcome");

        m.status = MarketStatus.Resolved;
        m.resolvedOutcome = outcome;

        // Final ban check
        _checkCreatorBan(marketId);

        emit MarketResolved(marketId, outcome);
    }

    function claim(uint256 marketId) external {
        Market storage m = markets[marketId];
        require(m.status == MarketStatus.Resolved, "Not resolved");

        Position storage pos = positions[marketId][msg.sender];
        uint256 payout;

        if (m.resolvedOutcome == Outcome.Yes && pos.yesShares > 0) {
            payout = (pos.yesShares * (m.yesPool + m.noPool)) / _totalYesShares(marketId, m);
            pos.yesShares = 0;
        } else if (m.resolvedOutcome == Outcome.No && pos.noShares > 0) {
            payout = (pos.noShares * (m.yesPool + m.noPool)) / _totalNoShares(marketId, m);
            pos.noShares = 0;
        }

        require(payout > 0, "Nothing to claim");
        payable(msg.sender).transfer(payout);
        emit Claimed(marketId, msg.sender, payout);
    }

    function _calculateShares(uint256 amount, uint256 targetPool, uint256 otherPool) internal pure returns (uint256) {
        if (targetPool == 0 && otherPool == 0) {
            return amount; // Initial liquidity: 1:1
        }
        if (targetPool == 0) {
            return amount;
        }
        // Constant product: shares proportional to contribution
        return (amount * 1e18) / (targetPool + amount);
    }

    function _totalYesShares(uint256, Market storage m) internal view returns (uint256) {
        // Simplified: use pool as proxy for total shares
        return m.yesPool > 0 ? m.yesPool : 1;
    }

    function _totalNoShares(uint256, Market storage m) internal view returns (uint256) {
        return m.noPool > 0 ? m.noPool : 1;
    }

    function _checkCreatorBan(uint256 marketId) internal {
        Market storage m = markets[marketId];
        if (
            block.timestamp >= m.createdAt + VOLUME_WINDOW &&
            m.totalVolume < VOLUME_THRESHOLD &&
            bannedUntil[m.creator] < block.timestamp
        ) {
            bannedUntil[m.creator] = block.timestamp + BAN_DURATION;
            emit CreatorBanned(m.creator, bannedUntil[m.creator]);
        }
    }

    function getMarket(uint256 marketId) external view returns (Market memory) {
        return markets[marketId];
    }

    function getPosition(uint256 marketId, address user) external view returns (Position memory) {
        return positions[marketId][user];
    }

    function getYesPrice(uint256 marketId) external view returns (uint256) {
        Market storage m = markets[marketId];
        uint256 total = m.yesPool + m.noPool;
        if (total == 0) return 50; // 50%
        return (m.yesPool * 100) / total;
    }

    function getNoPrice(uint256 marketId) external view returns (uint256) {
        Market storage m = markets[marketId];
        uint256 total = m.yesPool + m.noPool;
        if (total == 0) return 50;
        return (m.noPool * 100) / total;
    }

    function withdrawFees() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No fees");
        payable(owner).transfer(balance);
    }
}
