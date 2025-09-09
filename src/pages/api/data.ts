import { NextApiRequest, NextApiResponse } from "next";
import { mockExternalApiCall } from "@/services/apiService";

const API_KEY = '111111';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {    
        if (req.method === "GET") {
            const result = await mockExternalApiCall(API_KEY, "GET");
            res.status(200).json({ data: result.data, apiKey: API_KEY });
        } else if (req.method === "POST") {
            const newData = req.body;
            const result = await mockExternalApiCall(API_KEY, "POST", newData);
            res.status(200).json(result);
        } else {
            res.status(405).json({ error: `Method ${req.method} Not Allowed` });
        }
}
