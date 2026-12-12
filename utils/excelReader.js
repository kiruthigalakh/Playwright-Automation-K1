

import XLSX from "xlsx"

export async function getReadData(){

const workbook = XLSX.readFile("test-Data/testData2.xlsx")

const worksheet = workbook.Sheets["userdata"]


const data = XLSX.utils.sheet_to_json(worksheet)

return data 

}