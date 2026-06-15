import bcrypt from "bcryptjs";

import Usuario
from "@/models/Usuario";

import {
 connectDB
}
from "@/lib/mongodb";

export async function GET(){

 await connectDB();

 const password =
 await bcrypt.hash(
  "123456",
  10
 );

 await Usuario.create({

  nombre:
  "Administrador",

  correo:
  "admin@escuela.com",

  password,

  rol:
  "Administrador"

 });

 return Response.json({
  ok:true
 });

}