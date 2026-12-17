import React,{useState} from 'react'

const DataSharing = () => {
    // const [name,setName]=useState(sessionStorage.getItem("name")||"")
    const [storage,setStorage]=useState(
      {
        name:sessionStorage.getItem("name")||"",
        email:sessionStorage.getItem("email")||"",
        age:sessionStorage.getItem("age")||""
      })

    const handleChange=(e)=>{
      setStorage({...storage,[e.target.name]:e.target.value})
      sessionStorage.setItem(e.target.name,e.target.value)
    }
  return (
    <div>
      <form>
        Name: <input name="name" onChange={handleChange} value={storage.name}/><br/><br/>
        Email: <input name="email" onChange={handleChange} value={storage.email}/><br/><br/>
       Age: <input name="age" onChange={handleChange} value={storage.age}/>

      </form>
    </div>
  )
}

export default DataSharing