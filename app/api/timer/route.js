import { NextResponse } from "next/server";
// import { NextResponse } from "next/server";
// 👉 Ye Next.js ka built-in response helper hai
// 👉 Isse tum API ka response JSON format me bhejte ho

// export async function GET() {

// 👉 Ye ek API route handler hai
// 👉 Jab koi browser ya frontend hit karega:

// /api/timer

// 👉 Tab ye function run hoga

// 🔹 4. Response bhej rahe ho
// return NextResponse.json({

// 👉 Iska matlab:
// ➡️ Client ko JSON data bhejo


export async function GET() {
  try {
    const currentTime = new Date();

    return NextResponse.json({
      success: true,
      timestamp: currentTime.toISOString(),
      readable: currentTime.toLocaleTimeString(),
      unix: currentTime.getTime(),
      message: "Timer API called successfully!",
      requestId: crypto.randomUUID(), // better than Math.random()
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
        error: error.message,
      },
      { status: 500 }
    );
  }
}













// Chalo simple language me step-by-step samajhte hain ki tumhara API kya kar raha hai 👇

// 🔹 1. Import ho raha hai
// import { NextResponse } from "next/server";

// 👉 Ye Next.js ka built-in response helper hai
// 👉 Isse tum API ka response JSON format me bhejte ho

// 🔹 2. GET function kya hai?
// export async function GET() {

// 👉 Ye ek API route handler hai
// 👉 Jab koi browser ya frontend hit karega:

// /api/timer

// 👉 Tab ye function run hoga

// 🔹 3. Current time nikal rahe ho
// const currentTime = new Date();

// 👉 Ye system ka current date & time le raha hai

// 🔹 4. Response bhej rahe ho
// return NextResponse.json({

// 👉 Iska matlab:
// ➡️ Client ko JSON data bhejo

// 🔹 5. Andar kya data ja raha hai?
// ⏱ timestamp
// timestamp: currentTime.toISOString(),

// 👉 ISO format time (standard format)

// 2026-03-23T10:20:30.000Z
// 🕒 readable
// readable: currentTime.toLocaleTimeString(),

// 👉 Human readable time

// 3:50:30 PM
// 🔢 unix
// unix: currentTime.getTime(),

// 👉 Time in milliseconds since 1970
// 👉 Useful for calculations

// 💬 message
// message: "Timer API called successfully!"

// 👉 Just confirmation message

// 🆔 requestId
// requestId: Math.random().toString(36).substring(2, 15),

// 👉 Random ID generate kar raha hai
// 👉 Har request ka unique ID (tracking/debugging ke liye)

// 🔥 Simple Flow
// User hits API /api/timer
// Server current time leta hai
// Usko different formats me convert karta hai
// JSON me response bhej deta hai
// 🧠 Real Life Use
// Timer apps
// Logging system
// Debugging requests
// Backend health check API
// 🚀 Ek line me

// 👉 Ye API har request pe current time return karti hai (multiple formats me)

// Agar tum chaho toh main iska live frontend timer (React/Next.js) bhi bana deta hoon jo har second update hota rahe 🔥