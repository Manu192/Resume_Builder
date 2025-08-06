import axios from 'axios'

 export const commonAPI = (httprequest,url,reqdata)=>{
    const reqConfig = {
        method: httprequest,
        url,
        data:reqdata
    }


    return axios(reqConfig).then((res)=>{
        return res
    }).catch((err)=>{
        return err
    })
}