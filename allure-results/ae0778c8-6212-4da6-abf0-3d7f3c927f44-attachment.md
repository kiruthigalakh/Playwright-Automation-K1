# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\APITesting.spec.js >> Login with User Datas
- Location: tests\api\APITesting.spec.js:21:5

# Error details

```
Error: apiRequestContext.get: getaddrinfo ENOTFOUND dummyjson.comuser
Call log:
  - → GET https://dummyjson.comuser/me
    - user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - Content-Type: application/json
    - Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTMsInVzZXJuYW1lIjoibm9haGgiLCJlbWFpbCI6Im5vYWguaGVybmFuZGV6QHguZHVtbXlqc29uLmNvbSIsImZpcnN0TmFtZSI6Ik5vYWgiLCJsYXN0TmFtZSI6Ikhlcm5hbmRleiIsImdlbmRlciI6Im1hbGUiLCJpbWFnZSI6Imh0dHBzOi8vZHVtbXlqc29uLmNvbS9pY29uL25vYWhoLzEyOCIsImlhdCI6MTc5NjYyNTg5OCwiZXhwIjoxNzk2NjI5NDk4fQ.2S-lweJnOBVq96tlg9bjVa0XhAaFfS3LWOR6pOEM9Hs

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
  21  | test("Login with User Datas" , async ({}) => {
  22  | 
  23  | 
  24  | const apiRequest = await request.newContext()
  25  | const response = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.login , {
  26  |   data : {
  27  | 
  28  |     "username" : process.env.API_USERNAME ,
  29  |     "password" : process.env.API_PASSWORD
  30  |   },
  31  |   headers : {
  32  |     "Content-Type" : "application/json"
  33  |   }
  34  | 
  35  | })
  36  | 
  37  | const body = await response.json()
  38  | console.log(body)
  39  | expect(response.status()).toBe(200)
  40  | 
  41  | 
  42  | token = await body.accessToken
  43  | 
  44  | console.log("-----------------++++++++====-------------")
  45  | 
> 46  | const authUser = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAuthUser , {
      |                                   ^ Error: apiRequestContext.get: getaddrinfo ENOTFOUND dummyjson.comuser
  47  | 
  48  | 
  49  | 
  50  | headers : {
  51  |     "Content-Type" : "application/json" ,
  52  |     "Authorization" : `Bearer ${token}`
  53  | }
  54  | 
  55  | 
  56  | 
  57  | })
  58  | 
  59  | const authBody = await authUser.json()
  60  | console.log(authBody)
  61  | expect(authUser.status()).toBe(200)
  62  | 
  63  | 
  64  | })
  65  | 
  66  | 
  67  | 
  68  | 
  69  | 
  70  | test("Add with User Datas" , async ({}) => {
  71  | 
  72  | 
  73  | const apiRequest = await request.newContext()
  74  | const response = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.addUser , {
  75  |   data : {
  76  | 
  77  |     firstName : userData.firstName ,
  78  |     lastName : userData.lastName ,
  79  |     age : userData.age ,
  80  |     gender : userData.gender ,
  81  |     username : userData.username ,
  82  |     password : userData.password
  83  |   },
  84  |   headers : {
  85  |     "Content-Type" : "application/json"
  86  |   }
  87  | 
  88  | })
  89  | 
  90  | const body = await response.json()
  91  | console.log(body)
  92  | expect(response.status()).toBe(201)
  93  | 
  94  | })
  95  | test("Update User Datas" , async ({}) => {
  96  | const apiRequest = await request.newContext()
  97  | const response = await apiRequest.patch(process.env.API_BASEURL + api_EndPoint.updateUser + 12 , {
  98  | data : {
  99  | 
  100 |     firstName : userData.firstName ,
  101 |     lastName : userData.lastName ,
  102 |     age : userData.age ,
  103 |     gender : userData.gender ,
  104 |     
  105 |   },
  106 | 
  107 |   headers : {
  108 |     "Content-Type" : "application/json"
  109 |   }
  110 | 
  111 | })
  112 | 
  113 | 
  114 | const body = await response.json()
  115 | console.log(body)
  116 | expect(response.status()).toBe(200)
  117 | 
  118 | })
  119 | 
  120 | test("Delete a user" , async ({}) => {
  121 | const apiRequest = await request.newContext()
  122 | const response = await apiRequest.delete(process.env.API_BASEURL + api_EndPoint.deleteUser + 12)
  123 | 
  124 | const body = await response.json()
  125 | console.log(body)
  126 | expect(response.status()).toBe(200)
  127 | 
  128 | })
```