"use client";
import { IBodySendMailRequest } from "@/models/bodySendEmail";
import { useState } from "react";

export default function Home() {
  const [mailInfo, setMailInfo] =
    useState<IBodySendMailRequest>({
      content: "",
      from: "",
      subject: "",
      to: "",
    });
    const [alertMessage, setAlertMessage] = useState({
      message: "",
      status: ""
    })

  const sendEmail = async () => {
    const response = await fetch("/api/sendEmail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(mailInfo),
    });

    const responseJson = await response.json();

    if (responseJson.success) {
      setMailInfo({
        content: "",
        from: "",
        subject: "",
        to: "",
      });
      setAlertMessage({message: "Email sent successfully.", status: "success"})
    } else {
      setAlertMessage({message: "Failed to send email.", status: "error"})
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="max-w-lg mt-10">
        <h1 className="text-center">Email sender</h1>
      </div>

      <div>
        <input
          className="border w-full mt-2 rounded p-2 border-gray-200"
          type="text"
          placeholder="From (must be from 'cpadin790@gmail.com')"
          value={mailInfo.from}
          onChange={(e) =>
            setMailInfo({
              ...mailInfo,
              from: e.target.value,
            })
          }
        />
        <input
          className="border w-full mt-2 rounded p-2 border-gray-200"
          type="text"
          placeholder="To"
          value={mailInfo.to}
          onChange={(e) =>
            setMailInfo({ ...mailInfo, to: e.target.value })
          }
        />
        <input
          className="border w-full mt-2 rounded p-2 border-gray-200"
          type="text"
          placeholder="Subject"
          value={mailInfo.subject}
          onChange={(e) =>
            setMailInfo({
              ...mailInfo,
              subject: e.target.value,
            })
          }
        />
        <textarea
          className="border w-full mt-2 rounded p-2 border-gray-200"
          placeholder="Message"
          rows={5}
          value={mailInfo.content}
          onChange={(e) =>
            setMailInfo({
              ...mailInfo,
              content: e.target.value,
            })
          }
        />

        {alertMessage.message && (
          <div
            className={`mt-2 p-2 rounded ${
              alertMessage.status === "success"
                ? "bg-green-200 text-green-800"
                : "bg-red-200 text-red-800"
            }` }
          >
            {alertMessage.message}
          </div>
        )}

        <button
          onClick={sendEmail}
          className="w-full bg-blue-500 rounded mt-5 text-white p-2"
        >
          Send
        </button>
      </div>
    </div>
  );
}
