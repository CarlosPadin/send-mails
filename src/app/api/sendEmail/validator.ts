import { IBodySendMailRequest } from "@/models/bodySendEmail";

export const validateBodySendEmailRequest = (body: IBodySendMailRequest) => {
  const { to, subject, content, from } = body;

  if (!from || typeof from !== "string") {
    return { valid: false, message: "'from' is required and must be a string." };
  } else if(!from.includes("@")){
    return { valid: false, message: "'from' must be a valid email address." };
  }
  if (!to || typeof to !== "string") {
    return { valid: false, message: "'email' is required and must be a string." };
  } else if (!/\S+@\S+\.\S+/.test(to)) {
    return { valid: false, message: "'email' must be a valid email address." };
  }
  
  
  if (!subject || typeof subject !== "string") {
    return { valid: false, message: "'subject' is required and must be a string." };
  }
  if (!content || typeof content !== "string") {
    return { valid: false, message: "'content' is required and must be a string." };
  }

  return { valid: true, message: "Valid body." };
}