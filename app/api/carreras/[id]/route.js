import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Carrera from "@/models/Carrera";

export async function PUT(
  request,
  { params }
) {

  await connectDB();

  const body =
  await request.json();

  const carrera =
  await Carrera.findByIdAndUpdate(
    params.id,
    body,
    { new: true }
  );

  return NextResponse.json(carrera);
}

export async function DELETE(
  request,
  { params }
) {

  await connectDB();

  await Carrera.findByIdAndDelete(
    params.id
  );

  return NextResponse.json({
    mensaje:"Carrera eliminada"
  });
}