# Day 1: REST between services

- ai.js (port 4000) gives the question
- interview.js (port 3000) calls ai.js using fetch
- It's a timer. Suppose ai.js is running but stuck and never replies. Your user would be left waiting a long time.

    AbortSignal.timeout(3000) says: "If there's no answer in 3 seconds, stop waiting." Then the code goes to catch and returns your error message.

## When to use what
- REST: outside app to server
- gRPC: service to service, need answer now
- Queue: work can be done later

## Run
```
node ai.js
node interview.js.

## GRPC
-installed GRPC
@grpc/grpc-js lets Node send and receive gRPC calls.
@grpc/proto-loader lets Node read your .proto file.
- gRPC help to communicate with differnt services.
each services has itsouwn port number

| Prometheus showed "Empty query result" | Metric name in code was missing an "s" | Made the code and query names match, then rebuilt | Names must match exactly |

## To finish (Prometheus)
- Response time: query returned "Empty query result"
- Down alert: not tested yet (check the Alerts tab)

## Vault
- A locked locker for secrets
- vault.js gets SERVICE_SECRET when the service starts
- "root" token is only for practice
- Practice Vault forgets secrets when it restarts, so create the secret again