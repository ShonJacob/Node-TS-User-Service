import { NextFunction, Request, Response } from "express";
export const sendEmailForCreateUser = async (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    message: "Email sent successfully for new user",
    data: {
      userId: 1,
      email: "shon@test.com",
    },
  });
};
