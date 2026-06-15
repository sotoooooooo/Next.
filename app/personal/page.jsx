"use client";

import { useState,useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Swal from "sweetalert2";

export default function Personal(){

const [datos,setDatos]=useState([]);

const [form,setForm]=useState({
  nombre:"",
  curp:"",
  rfc:"",
  telefono:"",
  correo:"",
  cargo:"",
  area:""
});

const [editar,setEditar]=useState(false);

const [idEditar,setIdEditar]=
useState("");

const [buscar,setBuscar]=
useState("");

useEffect(()=>{
  cargar();
},[]);

async function cargar(){

 const res =
 await fetch("/api/personal");

 const data =
 await res.json();

 setDatos(data);

}

function cambio(e){

 setForm({
  ...form,
  [e.target.name]:
  e.target.value
 });

}

async function guardar(){

 if(!form.nombre){

  Swal.fire(
   "Error",
   "Ingrese nombre",
   "error"
  );

  return;
 }

 if(editar){

  await fetch(
  `/api/personal/${idEditar}`,
  {
   method:"PUT",
   headers:{
    "Content-Type":
    "application/json"
   },
   body:JSON.stringify(form)
  });

 }else{

  await fetch(
  "/api/personal",
  {
   method:"POST",
   headers:{
    "Content-Type":
    "application/json"
   },
   body:JSON.stringify(form)
  });

 }

 limpiar();

 cargar();

 Swal.fire(
 "Guardado",
 "Operación realizada",
 "success"
 );

}

function limpiar(){

 setForm({
  nombre:"",
  curp:"",
  rfc:"",
  telefono:"",
  correo:"",
  cargo:"",
  area:""
 });

 setEditar(false);

 setIdEditar("");

}

function editarRegistro(item){

 setEditar(true);

 setIdEditar(item._id);

 setForm(item);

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
  `/api/personal/${id}`,
  {
   method:"DELETE"
  });

  cargar();

 }

}

const filtrados =
datos.filter(item=>

 item.nombre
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
text-white
p-8">

<h1 className="
text-4xl
font-bold
mb-6">

Personal

</h1>

<div className="
bg-slate-700
p-6
rounded-xl">

<div className="
grid
md:grid-cols-2
gap-4">

<input
name="nombre"
placeholder="Nombre"
value={form.nombre}
onChange={cambio}
className="
bg-slate-600
p-3
rounded"
/>

<input
name="curp"
placeholder="CURP"
value={form.curp}
onChange={cambio}
className="
bg-slate-600
p-3
rounded"
/>

<input
name="rfc"
placeholder="RFC"
value={form.rfc}
onChange={cambio}
className="
bg-slate-600
p-3
rounded"
/>

<input
name="telefono"
placeholder="Teléfono"
value={form.telefono}
onChange={cambio}
className="
bg-slate-600
p-3
rounded"
/>

<input
name="correo"
placeholder="Correo"
value={form.correo}
onChange={cambio}
className="
bg-slate-600
p-3
rounded"
/>

<input
name="cargo"
placeholder="Cargo"
value={form.cargo}
onChange={cambio}
className="
bg-slate-600
p-3
rounded"
/>

<input
name="area"
placeholder="Área"
value={form.area}
onChange={cambio}
className="
bg-slate-600
p-3
rounded"
/>

</div>

<button
onClick={guardar}
className="
mt-5
bg-blue-600
px-5
py-3
rounded">

{editar
?"Actualizar"
:"Guardar"}

</button>

</div>

<div className="
bg-slate-700
p-6
rounded-xl
mt-6">

<input
placeholder="Buscar..."
value={buscar}
onChange={(e)=>
setBuscar(e.target.value)}
className="
bg-slate-600
p-3
rounded
w-full
mb-4"
/>

<table className="w-full">

<thead>

<tr className="
bg-slate-900">

<th className="p-3">
Nombre
</th>

<th className="p-3">
Cargo
</th>

<th className="p-3">
Área
</th>

<th className="p-3">
Acciones
</th>

</tr>

</thead>

<tbody>

{
filtrados.map(item=>(

<tr
key={item._id}
className="
border-b
border-slate-600">

<td className="p-3">
{item.nombre}
</td>

<td className="p-3">
{item.cargo}
</td>

<td className="p-3">
{item.area}
</td>

<td className="p-3">

<button
onClick={()=>
editarRegistro(item)}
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
eliminar(item._id)}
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