import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Personal from "@/models/Personal";

export async function GET(){

  await connectDB();

  const personal =
  await Personal.find();

  return NextResponse.json(personal);

}

export async function POST(req){

  await connectDB();

  const body =
  await req.json();

  const nuevo =
  await Personal.create(body);

  return NextResponse.json(nuevo);

}