import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Carrera from "@/models/Carrera";

export async function GET() {

  await connectDB();

  const carreras =
  await Carrera.find();

  return NextResponse.json(carreras);
}

export async function POST(req) {

  await connectDB();

  const body =
  await req.json();

  const carrera =
  await Carrera.create(body);

  return NextResponse.json(carrera);
}