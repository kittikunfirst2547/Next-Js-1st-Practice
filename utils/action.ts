'use server'

import { revalidatePath } from "next/cache"
import { redirect } from "next/dist/server/api-utils"
import { title } from "process";

export const createCamps = async (prevState,formData) => {
    await new Promise((resolve)=> setInterval(resolve,1000));
    const rawData = Object.fromEntries(formData)
    console.log(rawData)
    revalidatePath('/camp')
    return 'Create camp Success'
}



export const fetchCamps = async () => {
    
    const camps = [
        {id:1, title:'Korat'},
        {id:2, title:'Chiangmai'},
        {id:3, title:'Chonburi'},
    ]
    return camps;
}

