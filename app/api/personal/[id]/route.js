import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Personal from "@/models/Personal";

export async function PUT(
request,
{ params }
){

  await connectDB();

  const body =
  await request.json();

  const personal =
  await Personal.findByIdAndUpdate(
    params.id,
    body,
    { new:true }
  );

  return NextResponse.json(personal);
}

export async function DELETE(
request,
{ params }
){

  await connectDB();

  await Personal.findByIdAndDelete(
    params.id
  );

  return NextResponse.json({
    mensaje:"Eliminado"
  });
}