# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\APITesting.spec.js >> Login with User Datas
- Location: tests\api\APITesting.spec.js:21:6

# Error details

```
Error: apiRequestContext.get: getaddrinfo ENOTFOUND dummyjson.comuser
Call log:
  - → GET https://dummyjson.comuser/me
    - user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - Content-Type: application/json
    - Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTMsInVzZXJuYW1lIjoibm9haGgiLCJlbWFpbCI6Im5vYWguaGVybmFuZGV6QHguZHVtbXlqc29uLmNvbSIsImZpcnN0TmFtZSI6Ik5vYWgiLCJsYXN0TmFtZSI6Ikhlcm5hbmRleiIsImdlbmRlciI6Im1hbGUiLCJpbWFnZSI6Imh0dHBzOi8vZHVtbXlqc29uLmNvbS9pY29uL25vYWhoLzEyOCIsImlhdCI6MTc5NjYyMTY1NSwiZXhwIjoxNzk2NjI1MjU1fQ.3qMxqYivTJP9BcPENbgYS6_ofdYmm9BGy6quwS2Z_0c

```

# Test source

```ts
  1  | 
  2  | 
  3  | import {test, expect, request} from "@playwright/test"
  4  | const {api_EndPoint} = require( "../../utils/endPoint")
  5  | 
  6  | test("Get All User Datas" , async ({}) => {
  7  | 
  8  | 
  9  | const ApiRequest = await request.newContext()
  10 | 
  11 | const getReq = await ApiRequest.get(process.env.API_BASEURL + api_EndPoint.getallUsers)
  12 | 
  13 | 
  14 | const body = await getReq.json()
  15 | console.log(body)
  16 | expect(getReq.status()).toBe(200)
  17 | })
  18 | 
  19 | let token
  20 | 
  21 | test.only("Login with User Datas" , async ({}) => {
  22 | 
  23 | 
  24 | const apiRequest = await request.newContext()
  25 | const response = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.login , {
  26 |   data : {
  27 | 
  28 |     "username" : process.env.API_USERNAME ,
  29 |     "password" : process.env.API_PASSWORD
  30 |   },
  31 |   headers : {
  32 |     "Content-Type" : "application/json"
  33 |   }
  34 | 
  35 | })
  36 | 
  37 | const body = await response.json()
  38 | console.log(body)
  39 | expect(response.status()).toBe(200)
  40 | 
  41 | token = await body.accessToken
  42 | 
  43 | console.log("-----------------++++++++====-------------")
  44 | 
> 45 | const authUser = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAuthUser , {
     |                                   ^ Error: apiRequestContext.get: getaddrinfo ENOTFOUND dummyjson.comuser
  46 | 
  47 | 
  48 | 
  49 | headers : {
  50 |     "Content-Type" : "application/json" ,
  51 |     "Authorization" : `Bearer ${token}`
  52 | }
  53 | 
  54 | 
  55 | 
  56 | })
  57 | 
  58 | const authBody = await authUser.json()
  59 | console.log(authBody)
  60 | expect(authUser.status()).toBe(200)
  61 | 
  62 | 
  63 | })
```