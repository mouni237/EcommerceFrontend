import React from 'react'
import {Link,Outlet,useParams} from 'react-router-dom'
function About(){
    const {id}=useParams()
return(
    <div>
    <h1>About Page</h1>
    <h1>{id}</h1>
    <Outlet/>
    </div>
)
}
export default About