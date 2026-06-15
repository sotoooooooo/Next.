import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";

export async function POST(request){

    try{

        const data =
        await request.formData();

        const file =
        data.get("file");

        if(!file){

            return NextResponse.json({
                error:"No se recibió archivo"
            });
        }

        const bytes =
        await file.arrayBuffer();

        const buffer =
        Buffer.from(bytes);

        const nombreArchivo =
        Date.now() + "_" + file.name;

        const ruta =
        `public/uploads/alumnos/${nombreArchivo}`;

        await writeFile(
            ruta,
            buffer
        );

        return NextResponse.json({
            ruta:
            `/uploads/alumnos/${nombreArchivo}`
        });

    }catch(error){

        return NextResponse.json({
            error:error.message
        });

    }

}