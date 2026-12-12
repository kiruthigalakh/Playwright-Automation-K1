

import {test, expect, request} from "@playwright/test"
const {api_EndPoint, userData} = require( "../../utils/endPoint")

test("Get All User Datas" , async ({}) => {


const ApiRequest = await request.newContext()

const getReq = await ApiRequest.get(process.env.API_BASEURL + api_EndPoint.getallUsers)


const body = await getReq.json()
console.log(body)
expect(getReq.status()).toBe(200)
})

let token


test("Login with User Datas" , async ({}) => {


const apiRequest = await request.newContext()
const response = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.login , {
  data : {

    "username" : process.env.API_USERNAME ,
    "password" : process.env.API_PASSWORD
  },
  headers : {
    "Content-Type" : "application/json"
  }

})

const body = await response.json()
console.log(body)
expect(response.status()).toBe(200)


token = await body.accessToken

console.log("-----------------++++++++====-------------")

const authUser = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAuthUser , {



headers : {
    "Content-Type" : "application/json" ,
    "Authorization" : `Bearer ${token}`
}



})

const authBody = await authUser.json()
console.log(authBody)
expect(authUser.status()).toBe(200)


})





test("Add with User Datas" , async ({}) => {


const apiRequest = await request.newContext()
const response = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.addUser , {
  data : {

    firstName : userData.firstName ,
    lastName : userData.lastName ,
    age : userData.age ,
    gender : userData.gender ,
    username : userData.username ,
    password : userData.password
  },
  headers : {
    "Content-Type" : "application/json"
  }

})

const body = await response.json()
console.log(body)
expect(response.status()).toBe(201)

})
test("Update User Datas" , async ({}) => {
const apiRequest = await request.newContext()
const response = await apiRequest.patch(process.env.API_BASEURL + api_EndPoint.updateUser + 12 , {
data : {

    firstName : userData.firstName ,
    lastName : userData.lastName ,
    age : userData.age ,
    gender : userData.gender ,
    
  },

  headers : {
    "Content-Type" : "application/json"
  }

})


const body = await response.json()
console.log(body)
expect(response.status()).toBe(200)

})

test("Delete a user" , async ({}) => {
const apiRequest = await request.newContext()
const response = await apiRequest.delete(process.env.API_BASEURL + api_EndPoint.deleteUser + 12)

const body = await response.json()
console.log(body)
expect(response.status()).toBe(200)

})