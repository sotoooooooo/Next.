import { NextResponse }
from "next/server";

import { connectDB }
from "@/lib/mongodb";

import Alumno
from "@/models/Alumno";

export async function GET(){

  await connectDB();

  const alumnos =
  await Alumno.find();

  return NextResponse.json(
  alumnos);
}

export async function POST(req){

  await connectDB();

  const body =
  await req.json();

  const alumno =
  await Alumno.create(body);

  return NextResponse.json(
  alumno);
}