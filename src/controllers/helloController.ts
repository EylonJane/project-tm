import { NextApiRequest, NextApiResponse } from "next";
import { helloService } from "@/services/helloService";

export const helloController = {
  getHello: (req: NextApiRequest, res: NextApiResponse): void => {
    const message = helloService.getMessage();
    res.status(200).json({ message });
  }
};
