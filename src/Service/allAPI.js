import { commonAPI } from "./commonAPI"
import { serverURL } from "./serverURL"

//1. add resume details to the server -POST -reqbody


export const addresumeAPI = async(reqbody)=>{
    return await commonAPI('POST',`${serverURL}/resumes`,reqbody)
}

//2. get all resume details from the server -GET
export const getAllresumeAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/resumes`,'')
}

//delete resume details from the server -DELETE -reqbody
export const deleteresumeAPI = async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/resumes/${id}`,'')
}

// to get a resume using the GET method
export const getAresumeAPI = async(id)=>{
    return await commonAPI('GET',`${serverURL}/resumes/${id}`,'')
}

// to update a resume using the PUT method
export const updateResumeAPI =async (id, reqbody)=>{
    return await commonAPI('PUT',`${serverURL}/resumes/${id}`, reqbody)
}