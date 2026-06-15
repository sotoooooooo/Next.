"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import Sidebar from "@/components/Sidebar";

export default function Alumnos() {

  const [alumnos,setAlumnos] = useState([]);

  const [buscar,setBuscar] = useState("");

  const [form,setForm] =
    useState({
    matricula:"",
    nombre:"",
    curp:"",
    telefono:"",
    email:"",
    carrera:"",
    foto:""

    });

  const [editando,setEditando] =
  useState(false);

  const [idEditar,setIdEditar] =
  useState("");

  useEffect(()=>{
    obtenerAlumnos();
  },[]);

  async function obtenerAlumnos(){

    const res =
    await fetch("/api/alumnos");

    const data =
    await res.json();

    setAlumnos(data);
  }

  function handleChange(e){

    setForm({
      ...form,
      [e.target.name]:
      e.target.value
    });

  }
async function subirFoto(e){

  const archivo =
  e.target.files[0];

  if(!archivo) return;

  const formData =
  new FormData();

  formData.append(
    "file",
    archivo
  );

  try{

    const res =
    await fetch(
      "/api/upload",
      {
        method:"POST",
        body:formData
      }
    );

    const data =
    await res.json();

    if(data.error){

      Swal.fire(
        "Error",
        data.error,
        "error"
      );

      return;
    }

    setForm(prev => ({
      ...prev,
      foto:data.ruta
    }));

  }catch(error){

    Swal.fire(
      "Error",
      "No se pudo subir la imagen",
      "error"
    );

  }

}
  async function guardarAlumno(){

    if(!form.nombre){

      Swal.fire(
        "Error",
        "Ingrese nombre",
        "error"
      );

      return;
    }

    if(editando){

      await fetch(
        `/api/alumnos/${idEditar}`,
        {
          method:"PUT",
          headers:{
            "Content-Type":
            "application/json"
          },
          body:JSON.stringify(form)
        }
      );

      Swal.fire(
        "Actualizado",
        "Alumno actualizado",
        "success"
      );

    }else{

      await fetch(
        "/api/alumnos",
        {
          method:"POST",
          headers:{
            "Content-Type":
            "application/json"
          },
          body:JSON.stringify(form)
        }
      );

      Swal.fire(
        "Guardado",
        "Alumno registrado",
        "success"
      );

    }

    limpiar();

    obtenerAlumnos();

  }

function limpiar(){

  setForm({
    matricula:"",
    nombre:"",
    curp:"",
    telefono:"",
    email:"",
    carrera:"",
    foto:""
  });

  setEditando(false);

  setIdEditar("");

}

  function editarAlumno(alumno){

    setEditando(true);

    setIdEditar(alumno._id);
  setForm({
  matricula:alumno.matricula || "",
  nombre:alumno.nombre || "",
  curp:alumno.curp || "",
  telefono:alumno.telefono || "",
  email:alumno.email || "",
  carrera:alumno.carrera || "",
  foto:alumno.foto || ""
});

    window.scrollTo({
      top:0,
      behavior:"smooth"
    });

  }

  async function eliminarAlumno(id){

    const result =
    await Swal.fire({

      title:"¿Eliminar?",

      text:"No podrá recuperarse",

      icon:"warning",

      showCancelButton:true,

      confirmButtonText:"Eliminar"

    });

    if(result.isConfirmed){

      await fetch(
        `/api/alumnos/${id}`,
        {
          method:"DELETE"
        }
      );

      obtenerAlumnos();

      Swal.fire(
        "Eliminado",
        "Registro eliminado",
        "success"
      );

    }

  }

  const filtrados =
  alumnos.filter((a)=>

    a.nombre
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

        Gestión de Alumnos

        </h1>

        <div className="
        bg-slate-700
        p-6
        rounded-xl
        mb-6">

          <div className="
          grid
          md:grid-cols-3
          gap-4">

            <input
              name="matricula"
              value={form.matricula}
              onChange={handleChange}
              placeholder="Matrícula"
              className="
              bg-slate-600
              p-3
              rounded"
            />

            <input
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Nombre"
              className="
              bg-slate-600
              p-3
              rounded"
            />

            <input
              name="curp"
              value={form.curp}
              onChange={handleChange}
              placeholder="CURP"
              className="
              bg-slate-600
              p-3
              rounded"
            />

            <input
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="Teléfono"
              className="
              bg-slate-600
              p-3
              rounded"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="
              bg-slate-600
              p-3
              rounded"
            />

            <input
              name="carrera"
              value={form.carrera}
              onChange={handleChange}
              placeholder="Carrera"
              className="
              bg-slate-600
              p-3
              rounded"
            />

            <input
              type="file"
              onChange={subirFoto}
              className="
              bg-slate-600
              p-3
              rounded"
            />
            {
          form.foto && (

            <img
              src={form.foto}
              alt="Foto"
              className="
              w-32
              h-32
              rounded-full
              object-cover
              border-4
              border-blue-500
              mt-4"
            />

          )
          }

          </div>

          <button

            onClick={guardarAlumno}

            className="
            mt-5
            bg-blue-600
            hover:bg-blue-700
            px-6
            py-3
            rounded-lg">

            {
              editando
              ?
              "Actualizar Alumno"
              :
              "Guardar Alumno"
            }

          </button>

        </div>

        <div className="
        bg-slate-700
        p-4
        rounded-xl">

          <input

            placeholder="Buscar alumno..."

            value={buscar}

            onChange={(e)=>
            setBuscar(
            e.target.value)}

            className="
            bg-slate-600
            p-3
            rounded
            w-full
            mb-5"

          />

          <table className="
          w-full
          text-left">

            <thead>

              <tr className="
              bg-slate-900">

              <th className="p-3">
              Foto
              </th>

              <th className="p-3">
              Matrícula
              </th>

              <th className="p-3">
              Nombre
              </th>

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
                filtrados.map(
                (alumno)=>(

                  <tr
                  key={alumno._id}
                  className="
                  border-b
                  border-slate-600">

                    <td className="p-3">
                      {alumno.matricula}
                    </td>

                    <td className="p-3">
                      {alumno.nombre}
                    </td>

                    <td className="p-3">
                      {alumno.carrera}
                    </td>

                    <td className="p-3">

                      <button

                        onClick={()=>
                        editarAlumno(
                        alumno)}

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
                        eliminarAlumno(
                        alumno._id)}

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