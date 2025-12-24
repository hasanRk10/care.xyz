'use server'

import { collections, dbConnect } from "@/lib/dbConnect"
import { ObjectId } from "mongodb";


export const getService = async () =>{
    console.log(process.env.NEXT_PUBLIC_DBNAME);
    const services = await dbConnect(collections.SERVICES).find().toArray();
    return services;
}

export const getSingService = async (id) =>{
    if(id.length != 24){
        return {};
    }
    const query = {_id: new ObjectId(id)};

const service = await dbConnect(collections.SERVICES).findOne(query);
return service || {};
}

