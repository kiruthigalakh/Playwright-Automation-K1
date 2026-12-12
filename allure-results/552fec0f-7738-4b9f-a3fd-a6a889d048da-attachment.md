# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\APITesting.spec.js >> Login with User Datas
- Location: tests\api\APITesting.spec.js:22:5

# Error details

```
Error: apiRequestContext.get: getaddrinfo ENOTFOUND dummyjson.comuser
Call log:
  - → GET https://dummyjson.comuser/me
    - user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - Content-Type: application/json
    - Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTMsInVzZXJuYW1lIjoibm9haGgiLCJlbWFpbCI6Im5vYWguaGVybmFuZGV6QHguZHVtbXlqc29uLmNvbSIsImZpcnN0TmFtZSI6Ik5vYWgiLCJsYXN0TmFtZSI6Ikhlcm5hbmRleiIsImdlbmRlciI6Im1hbGUiLCJpbWFnZSI6Imh0dHBzOi8vZHVtbXlqc29uLmNvbS9pY29uL25vYWhoLzEyOCIsImlhdCI6MTc5NjYyNjA5MiwiZXhwIjoxNzk2NjI5NjkyfQ.kWxsfTCWNbUzryUdKCg5eYF8iyPdrBmwh4TrhVshENA

```

# Test source

```ts
  1   | 
  2   | 
  3   | import {test, expect, request} from "@playwright/test"
  4   | const {api_EndPoint, userData} = require( "../../utils/endPoint")
  5   | 
  6   | test("Get All User Datas" , async ({}) => {
  7   | 
  8   | 
  9   | const ApiRequest = await request.newContext()
  10  | 
  11  | const getReq = await ApiRequest.get(process.env.API_BASEURL + api_EndPoint.getallUsers)
  12  | 
  13  | 
  14  | const body = await getReq.json()
  15  | console.log(body)
  16  | expect(getReq.status()).toBe(200)
  17  | })
  18  | 
  19  | let token
  20  | 
  21  | 
  22  | test("Login with User Datas" , async ({}) => {
  23  | 
  24  | 
  25  | const apiRequest = await request.newContext()
  26  | const response = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.login , {
  27  |   data : {
  28  | 
  29  |     "username" : process.env.API_USERNAME ,
  30  |     "password" : process.env.API_PASSWORD
  31  |   },
  32  |   headers : {
  33  |     "Content-Type" : "application/json"
  34  |   }
  35  | 
  36  | })
  37  | 
  38  | const body = await response.json()
  39  | console.log(body)
  40  | expect(response.status()).toBe(200)
  41  | 
  42  | 
  43  | token = await body.accessToken
  44  | 
  45  | console.log("-----------------++++++++====-------------")
  46  | 
> 47  | const authUser = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAuthUser , {
      |                                   ^ Error: apiRequestContext.get: getaddrinfo ENOTFOUND dummyjson.comuser
  48  | 
  49  | 
  50  | 
  51  | headers : {
  52  |     "Content-Type" : "application/json" ,
  53  |     "Authorization" : `Bearer ${token}`
  54  | }
  55  | 
  56  | 
  57  | 
  58  | })
  59  | 
  60  | const authBody = await authUser.json()
  61  | console.log(authBody)
  62  | expect(authUser.status()).toBe(200)
  63  | 
  64  | 
  65  | })
  66  | 
  67  | 
  68  | 
  69  | 
  70  | 
  71  | test("Add with User Datas" , async ({}) => {
  72  | 
  73  | 
  74  | const apiRequest = await request.newContext()
  75  | const response = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.addUser , {
  76  |   data : {
  77  | 
  78  |     firstName : userData.firstName ,
  79  |     lastName : userData.lastName ,
  80  |     age : userData.age ,
  81  |     gender : userData.gender ,
  82  |     username : userData.username ,
  83  |     password : userData.password
  84  |   },
  85  |   headers : {
  86  |     "Content-Type" : "application/json"
  87  |   }
  88  | 
  89  | })
  90  | 
  91  | const body = await response.json()
  92  | console.log(body)
  93  | expect(response.status()).toBe(201)
  94  | 
  95  | })
  96  | test("Update User Datas" , async ({}) => {
  97  | const apiRequest = await request.newContext()
  98  | const response = await apiRequest.patch(process.env.API_BASEURL + api_EndPoint.updateUser + 12 , {
  99  | data : {
  100 | 
  101 |     firstName : userData.firstName ,
  102 |     lastName : userData.lastName ,
  103 |     age : userData.age ,
  104 |     gender : userData.gender ,
  105 |     
  106 |   },
  107 | 
  108 |   headers : {
  109 |     "Content-Type" : "application/json"
  110 |   }
  111 | 
  112 | })
  113 | 
  114 | 
  115 | const body = await response.json()
  116 | console.log(body)
  117 | expect(response.status()).toBe(200)
  118 | 
  119 | })
  120 | 
  121 | test("Delete a user" , async ({}) => {
  122 | const apiRequest = await request.newContext()
  123 | const response = await apiRequest.delete(process.env.API_BASEURL + api_EndPoint.deleteUser + 12)
  124 | 
  125 | const body = await response.json()
  126 | console.log(body)
  127 | expect(response.status()).toBe(200)
  128 | 
  129 | })
```