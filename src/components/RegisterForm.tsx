// // src/components/RegisterForm.tsx

// import React from "react";
// import { useForm } from "react-hook-form";
// import { useAuth } from "../hook/useAuth"; // Import your custom hook
// import { register as registerUser } from "../redux/slice/authSlice";
// import { Link, useNavigate } from "react-router-dom";

// interface RegisterInputForm {
//   name: string;
//   username: string;
//   password: string;
// }

// const RegisterForm: React.FC = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<RegisterInputForm>();
//   const { dispatch } = useAuth(); // Use the hook to get dispatch
//   const navigate = useNavigate();

//   const onSubmit = async (data: RegisterInputForm) => {
//     try {
//       // Dispatch the async thunk action
//       await dispatch(registerUser(data)); // This will now be properly typed
//       alert("Registration successful!");
//       navigate("/Login");
//     } catch (error) {
//       console.error("Registration failed:", error);
//     }
//   };

//   return (
//     <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
//       <div className="sm:mx-auto sm:w-full sm:max-w-sm">
//         <img
//           className="mx-auto h-10 w-auto"
//           src="https://tailwindui.com/plus/img/logos/mark.svg?color=indigo&shade=600"
//           alt="Your Company"
//         />
//         <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-gray-900">
//           Register for an account
//         </h2>
//       </div>

//       <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//           <div>
//             <label
//               htmlFor="name"
//               className="block text-sm font-medium text-gray-900"
//             >
//               Name
//             </label>
//             <div className="mt-2">
//               <input
//                 {...register("name", { required: "Name is required" })}
//                 type="text"
//                 id="name"
//                 placeholder="Full Name"
//                 className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600"
//               />
//               {errors.name && (
//                 <span className="text-red-600 text-sm">
//                   {errors.name.message}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div>
//             <label
//               htmlFor="email"
//               className="block text-sm font-medium text-gray-900"
//             >
//               Email address
//             </label>
//             <div className="mt-2">
//               <input
//                 {...register("username", { required: "Email is required" })}
//                 type="text"
//                 id="username"
//                 placeholder="Email"
//                 className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600"
//               />
//               {errors.username && (
//                 <span className="text-red-600 text-sm">
//                   {errors.username.message}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div>
//             <label
//               htmlFor="password"
//               className="block text-sm font-medium text-gray-900"
//             >
//               Password
//             </label>
//             <div className="mt-2">
//               <input
//                 {...register("password", { required: "Password is required" })}
//                 type="password"
//                 id="password"
//                 placeholder="Password"
//                 className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600"
//               />
//               {errors.password && (
//                 <span className="text-red-600 text-sm">
//                   {errors.password.message}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div>
//             <button
//               type="submit"
//               className="w-full flex justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
//             >
//               Register
//             </button>
//           </div>
//         </form>

//         <p className="mt-10 text-center text-sm text-gray-500">
//           Already a member?
//           <Link
//             to={"/Login"}
//             className="font-semibold text-indigo-600 hover:text-indigo-500"
//           >
//             Sign in
//           </Link>
//         </p>
//         <p className="mt-10 text-center text-sm/6 text-gray-500">
//           <Link
//             to={"/"}
//             className="font-semibold text-indigo-600 hover:text-indigo-500"
//           >
//             Back to home
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default RegisterForm;
