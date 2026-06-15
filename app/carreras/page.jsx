"use client";

import { useEffect,useState } from "react";
import Sidebar from "@/components/Sidebar";
import Swal from "sweetalert2";

export default function Carreras() {

  const [carreras,setCarreras] =
  useState([]);

  const [nombre,setNombre] =
  useState("");

  const [buscar,setBuscar] =
  useState("");

  const [editar,setEditar] =
  useState(false);

  const [idEditar,setIdEditar] =
  useState("");

  useEffect(()=>{
    obtenerCarreras();
  },[]);

  async function obtenerCarreras(){

    const res =
    await fetch("/api/carreras");

    const data =
    await res.json();

    setCarreras(data);
  }

  async function guardar(){

    if(nombre===""){
      return Swal.fire(
        "Error",
        "Ingrese carrera",
        "error"
      );
    }

    if(editar){

      await fetch(
      `/api/carreras/${idEditar}`,
      {
        method:"PUT",
        headers:{
          "Content-Type":
          "application/json"
        },
        body:JSON.stringify({
          nombreCarrera:nombre
        })
      });

      Swal.fire(
        "Actualizado",
        "Carrera actualizada",
        "success"
      );

    }else{

      await fetch(
      "/api/carreras",
      {
        method:"POST",
        headers:{
          "Content-Type":
          "application/json"
        },
        body:JSON.stringify({
          nombreCarrera:nombre
        })
      });

      Swal.fire(
        "Guardado",
        "Carrera registrada",
        "success"
      );
    }

    setNombre("");
    setEditar(false);
    setIdEditar("");

    obtenerCarreras();
  }

  function editarCarrera(c){

    setNombre(c.nombreCarrera);
    setIdEditar(c._id);
    setEditar(true);

  }

  async function eliminar(id){

    const r =
    await Swal.fire({
      title:"¿Eliminar?",
      icon:"warning",
      showCancelButton:true
    });

    if(r.isConfirmed){

      await fetch(
      `/api/carreras/${id}`,
      {
        method:"DELETE"
      });

      obtenerCarreras();

      Swal.fire(
      "Eliminado",
      "",
      "success");
    }
  }

  const filtradas =
  carreras.filter(c =>
    c.nombreCarrera
    ?.toLowerCase()
    .includes(
      buscar.toLowerCase()
    )
  );

  return(

    <div className="flex">

      <Sidebar/>

      <main className="
      flex-1
      bg-slate-800
      min-h-screen
      p-8
      text-white">

        <h1 className="
        text-4xl
        font-bold
        mb-6">

        Carreras

        </h1>

        <div className="
        bg-slate-700
        p-6
        rounded-xl">

          <input

            value={nombre}

            onChange={(e)=>
            setNombre(
            e.target.value)}

            placeholder=
            "Nombre de carrera"

            className="
            bg-slate-600
            p-3
            rounded
            w-full"

          />

          <button

            onClick={guardar}

            className="
            mt-4
            bg-blue-600
            px-5
            py-3
            rounded">

            {
              editar
              ?
              "Actualizar"
              :
              "Guardar"
            }

          </button>

        </div>

        <div className="
        bg-slate-700
        p-6
        rounded-xl
        mt-6">

          <input

            placeholder=
            "Buscar carrera..."

            value={buscar}

            onChange={(e)=>
            setBuscar(
            e.target.value)}

            className="
            bg-slate-600
            p-3
            rounded
            w-full
            mb-4"

          />

          <table className="
          w-full">

            <thead>

              <tr
              className="
              bg-slate-900">

                <th className="p-3">
                  Carrera
                </th>

                <th className="p-3">
                  Acciones
                </th>

              </tr>

            </thead>

            <tbody>

              {
                filtradas.map(c => (

                  <tr
                  key={c._id}
                  className="
                  border-b
                  border-slate-600">

                    <td className="p-3">
                      {c.nombreCarrera}
                    </td>

                    <td className="p-3">

                      <button

                        onClick={()=>
                        editarCarrera(c)}

                        className="
                        bg-yellow-500
                        px-3
                        py-1
                        rounded
                        mr-2">

                        Editar

                      </button>

                      <button

                        onClick={()=>
                        eliminar(c._id)}

                        className="
                        bg-red-600
                        px-3
                        py-1
                        rounded">

                        Eliminar

                      </button>

                    </td>

                  </tr>

                ))
              }

            </tbody>

          </table>

        </div>

      </main>

    </div>

  );
}