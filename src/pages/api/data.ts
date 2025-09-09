import { NextApiRequest, NextApiResponse } from "next";
import { mockExternalApiCall } from "@/services/apiService";

const API_KEY = "123456";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse
): Promise<void> {
	if (req.method === "GET") {
		try {
			const result = await mockExternalApiCall(API_KEY, "GET");
			res.status(200).json({ data: result.data, error: null });
		} catch (error) {
			if (error instanceof Error) {
				res.status(404).json({ data: null, error: error.message });
			}
		}
	} else {
		res
			.status(405)
			.json({ data: null, error: `Method ${req.method} Not Allowed` });
	}
}
