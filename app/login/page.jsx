"use client";

import { signIn }
from "next-auth/react";

import { useRouter }
from "next/navigation";

import { useState }
from "react";

import Swal from "sweetalert2";

export default function Login(){

 const router =
 useRouter();

 const [correo,setCorreo] =
 useState("");

 const [password,setPassword] =
 useState("");

 async function ingresar(){

  const res =
  await signIn(
   "credentials",
   {
    correo,
    password,
    redirect:false
   }
  );

  if(res.error){

   Swal.fire(
    "Error",
    res.error,
    "error"
   );

   return;
  }

  router.push("/");

 }

 return(

<div className="
min-h-screen
flex
justify-center
items-center
bg-slate-900">

<div className="
bg-slate-800
p-8
rounded-xl
w-96">

<h1 className="
text-white
text-3xl
font-bold
mb-5">

Control Escolar

</h1>

<input

placeholder="Correo"

className="
w-full
p-3
rounded
mb-3
bg-slate-700
text-white"

value={correo}

onChange={(e)=>
setCorreo(
e.target.value)}

 />

<input

type="password"

placeholder="Contraseña"

className="
w-full
p-3
rounded
mb-3
bg-slate-700
text-white"

value={password}

onChange={(e)=>
setPassword(
e.target.value)}

 />

<button

onClick={ingresar}

className="
w-full
bg-blue-600
p-3
rounded
text-white">

Ingresar

</button>

</div>

</div>

 );

}