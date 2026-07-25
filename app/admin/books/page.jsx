// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";

// export default function KelolaBuku() {
//   const router = useRouter();

//   useEffect(() => {
//     const role = localStorage.getItem("role");
//     if (role !== "Admin") {
//       alert("Akses ditolak!");
//       router.push("/");
//     }
//   }, []);

//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-bold mb-4">📚 Kelola Buku</h1>

//       <button
//         onClick={() => router.push("/admin-dashboard")}
//         className="bg-blue-600 text-white px-4 py-2 rounded"
//       >
//         Kembali
//       </button>
//     </div>
//   );
// }
