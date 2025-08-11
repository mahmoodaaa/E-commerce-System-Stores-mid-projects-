//redis.js
import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();
const redis = new Redis(process.env.UPSTASH_REDIS_URL, {
    retryStrategy(times) {
        const delay = Math.min(times * 50, 2000);
        return delay;
    },
    enableOfflineQueue: true, // Changed to true for better offline handling
    reconnectOnError: (err) => {
        const targetError = "READONLY";
        if (err.message.includes(targetError)) {
            return true;
        }
    }
});

redis.on("error", (error) => {
    console.error("Redis Error:", error);
});

redis.on("connect", () => {
    console.log("Redis connected successfully");
});

export default redis;