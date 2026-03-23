import Image from "next/image";

export default async function Home() {
  const response = await fetch("http://localhost:3000/api/timer", {
  cache: "no-cache"
});

// 4. 🚫 cache: "no-cache"

// 👉 Ye sabse important part hai

// Default behavior:
// Next.js / browser data ko cache kar leta hai
// Baar-baar same response mil sakta hai
// Tumne kya kiya:

  const data = await response.json()
  return (
    <div>
      <h1>Nextjs Response (default)</h1>
      <h1>Time: {data.readable}</h1>
      <p> Request ID: {data.requestId}</p>
     
    </div>

  );
}



























// Chalo is line ko simple aur clear tarike se samajhte hain 👇

// 🔹 Tumhara code
// const response = await fetch("http://localhost:3000/api/timer", {
//   cache: "no-cache"
// });
// 🔍 Step-by-step explanation
// 1. 🌐 fetch(...)

// 👉 Ye API call karne ke liye use hota hai
// 👉 Tum /api/timer endpoint ko request bhej rahe ho

// ➡️ Matlab:

// Browser/Next.js server → API ko call karega
// API → response return karegi (jo tumne banayi hai)
// 2. ⏳ await

// 👉 await ka matlab:

// Jab tak API se response na aaye, code wait kare

// ➡️ Without await:

// Response pending rahega
// ➡️ With await:
// Proper data milne ke baad next line chalegi
// 3. 📦 response

// 👉 Isme raw response object store hota hai
// 👉 Abhi JSON nahi hai!

// Agar tumhe data chahiye:

// const data = await response.json();
// 4. 🚫 cache: "no-cache"

// 👉 Ye sabse important part hai

// Default behavior:
// Next.js / browser data ko cache kar leta hai
// Baar-baar same response mil sakta hai
// Tumne kya kiya:
// cache: "no-cache"

// 👉 Har request pe fresh data milega

// 🔥 Example samajho

// Tumhari API kya karti hai?
// 👉 Har baar current time return karti hai

// ❌ Agar cache ON ho:
// Time update nahi hoga
// Same old time milta rahega
// ✅ no-cache use karne se:
// Har request pe naya time
// Real-time feel milega
// 🧠 Simple analogy

// 👉 Cache = screenshot
// 👉 No-cache = live video 🎥

// 🚀 Full flow
// const response = await fetch("http://localhost:3000/api/timer", {
//   cache: "no-cache"
// });

// const data = await response.json();

// console.log(data);
// 💡 Important (Next.js special)
// Server Components me fetch by default cached hota hai
// Isliye cache: "no-cache" ya revalidate: 0 use karte hain
// 🏁 One line summary

// 👉 Ye code API ko call karta hai aur har baar fresh (non-cached) data laata hai

// Agar tum chaho toh main tumhe SSR vs CSR vs caching ka complete concept (interview level) bhi samjha deta hoon 🔥
