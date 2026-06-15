import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import bcrypt from "bcryptjs";

import Usuario from "@/models/Usuario";
import { connectDB } from "@/lib/mongodb";

const handler = NextAuth({

 providers:[

  CredentialsProvider({

   name:"credentials",

   credentials:{

    correo:{},
    password:{}

   },

   async authorize(credentials){

    await connectDB();

    const usuario =
    await Usuario.findOne({
      correo:
      credentials.correo
    });

    if(!usuario){
      throw new Error(
      "Usuario no encontrado");
    }

    const coincide =
    await bcrypt.compare(
      credentials.password,
      usuario.password
    );

    if(!coincide){
      throw new Error(
      "Contraseña incorrecta"
      );
    }

    return{
      id:usuario._id,
      nombre:usuario.nombre,
      correo:usuario.correo,
      rol:usuario.rol
    };

   }

  })

 ],

 session:{
  strategy:"jwt"
 },

 callbacks:{

  async jwt({
   token,
   user
  }){

   if(user){
    token.rol =
    user.rol;
   }

   return token;
  },

  async session({
   session,
   token
  }){

   session.user.rol =
   token.rol;

   return session;
  }

 }

});

export {
 handler as GET,
 handler as POST
};