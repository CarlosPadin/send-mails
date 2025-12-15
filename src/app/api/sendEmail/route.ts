import { NextRequest, NextResponse } from "next/server";
import { validateBodySendEmailRequest } from "./validator";
import { IBodySendMailRequest } from "@/models/bodySendEmail";
import { sendEmailService } from "@/services/sendEmails/sendEmails";

export async function POST(request: NextRequest) {
  const res: IBodySendMailRequest = await request.json();

  const isValidRequest = validateBodySendEmailRequest(res);

  if (!isValidRequest.valid) {
    return NextResponse.json(
      { message: isValidRequest.message, success: false },
      { status: 400 }
    );
  }

  const result = await sendEmailService(res);

  if (result.success) {
    return NextResponse.json(result, {status: 200})
  }

  return NextResponse.json(result, {status: 500});
}
