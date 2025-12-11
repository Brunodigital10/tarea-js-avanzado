console.log("todo esta ok");

class Tarea {
    constructor(id, titulo, completada){
      this.id = id
      this.titulo = titulo
      this.completada = completada}
    toggleEstado(){
       this.completada = !this.completada}}
  class GestorTareas {
    constructor(){this.tareas = []}
    agregarTarea(t){
      let x = this.tareas.length+1
      let nuev = new Tarea(x,t,false)
      this.tareas.push(nuev)}
    listarTareas(){
        console.log("Listado de tareas:")
        this.tareas.forEach((ta)=>{
          console.log( ta.id + " - " + ta.titulo + " - " + ta.completada )
        })}
    buscarPorTitulo(tit){
      let r = this.tareas.find((t)=> t.titulo===tit )
      return r}
    listarCompletadas(){
      let comp = this.tareas.filter( (t)=>t.completada==true )
      return comp}}
  
  
  
  function cargarTareas(){
  
    return new Promise((res)=>{
  
      setTimeout(()=>{
  
        let arr = []
        arr.push( new Tarea(1,"Arreglar la ventana",false) )
        arr.push( new Tarea(2,"Estudiar la diplomatura",false) )
        arr.push( new Tarea(3,"Limpiar el coche",true) )
        res(arr)
      },2000)
  })}
  
  let gestor = new GestorTareas()
  
  async function main(){
    let data = await cargarTareas()
  
    gestor.tareas = data
  
    console.log("Tareas cargadas correctamente")
  gestor.listarTareas()
  gestor.agregarTarea("Nueva tarea agregada por el usuario")
  console.log("Lista actualizada:")
  gestor.listarTareas()
  let comp = gestor.listarCompletadas()
  console.log("Tareas completadas:")
  comp.forEach((x)=>{
    console.log(x.id + " - " + x.titulo + " - " + x.completada)
  })
  }

  main()
  