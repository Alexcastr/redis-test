```Bash
# Comando para installar redis 

docker run -d --name redis-stack -p 6379:6379 -p 8001:8001 redis/redis-stack:latest

# You can use Redis Insight by pointing your browser to localhost:8001.
```


Hashes in Redis --> client.hset 
```Bash
HSET
HGET
HGETALL
HMGET
HINCRBY



# For lists 
# Linked lists of string values 
# optimized for adding /removing add head/tail

LPUSH / RPUSH
LPOP / RPOP
LLEN
LMOVE
LRANGE
LTRIM


```
