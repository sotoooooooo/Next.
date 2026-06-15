import Sidebar
from "@/components/Sidebar";

export default function Home(){

  return(

    <div
    className="
    flex
    bg-slate-800
    min-h-screen">

      <Sidebar/>

      <main
      className="
      flex-1
      p-10
      text-white">

        <h1
        className="
        text-4xl
        font-bold">

        Dashboard

        </h1>

        <div
        className="
        grid
        grid-cols-4
        gap-5
        mt-10">

          <div
          className="
          bg-slate-700
          p-6
          rounded-xl">

            <h2>Alumnos</h2>
            <p
            className="
            text-3xl">
            0
            </p>

          </div>

          <div
          className="
          bg-slate-700
          p-6
          rounded-xl">

            <h2>Carreras</h2>
            <p
            className="
            text-3xl">
            0
            </p>

          </div>

        </div>

      </main>

    </div>

  );

}