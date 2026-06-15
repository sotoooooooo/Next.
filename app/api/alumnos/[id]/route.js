import { NextResponse }
from "next/server";

import { connectDB }
from "@/lib/mongodb";

import Alumno
from "@/models/Alumno";

export async function PUT(
request,
{ params }
){

  await connectDB();

  const body =
  await request.json();

  const alumno =
  await Alumno.findByIdAndUpdate(
    params.id,
    body,
    { new:true }
  );

  return NextResponse.json(
  alumno);
}

export async function DELETE(
request,
{ params }
){

  await connectDB();

  await Alumno.findByIdAndDelete(
    params.id
  );

  return NextResponse.json({
    mensaje:"Eliminado"
  });

}