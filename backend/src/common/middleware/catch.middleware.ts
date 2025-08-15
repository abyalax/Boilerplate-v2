import type { Request } from "express";

export const catchMethodNotAllowed = async (req: Request) => {
  console.log('masuk catchMethodNotAllowed');
  return {
    statusCode: 405,
    message: `Method ${req.method} not allowed on ${req.originalUrl}`,
  };
};