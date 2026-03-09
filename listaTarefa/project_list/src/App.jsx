import { useState , useEffect  } from 'react'
import './App.css'

//FUNÇAO APP
function App (){
const [tasks, setTasks] = useState(() => {
	const savedTasks = localStorage.getItem("tasks")
	return savedTasks ? JSON.parse(savedTasks) : [
		''
		
	]
})
	const [inputValue , setInputValue] = useState('')
	
	useEffect(() => {
		localStorage.setItem("tasks", JSON.stringify(tasks))
	}, [tasks])

	//FUNCAO INPUT 
	function inputChange(event){
		setInputValue (event.target.value)
	}
	
	//FUNCAO DO BOTAO ADICIONAR 
	function buttonClick(){
		setTasks ([... tasks , inputValue])
		setInputValue('')
	}
	
	//FUNCAO DO BOTAO EXCLUIR
	function buttonDelete(index){
		const newTasks = tasks.filter((item, i ) => i !== index)
		setTasks(newTasks)
	}
	
	return (
		<div className='container'>
			<h1>Lista de Tarefas</h1>
			<input placeholder="Digite aqui sua tarefa" value={inputValue} onChange={inputChange} />
			
			<button  className='bnt-add' onClick={buttonClick}>Adicionar</button>
			
			<ul>
			  {
				  tasks.map((item, index) => (
					  <li key={index}>{item}
					  	<button className='bnt-excluir' onClick={()=> buttonDelete(index)}><svg xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="20px" fill="#1f1f1f"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button>

					  
					  </li>
				  ))
			  }
			   
			</ul>
		</div>
		
	)
}
export default App