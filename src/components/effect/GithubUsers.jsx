import React, { useState } from 'react';
import './GithubUser.css';
import { useEffect } from 'react';


export default function GithubUsers() {
const [users, setUser] = useState([]);
const [loading, setLoading] = useState(true);


  async function fetchUsers() {
    try{
       const response = await fetch('https://api.github.com/users');
       const result = await response .json();
       setUser(result);
       setLoading (false);
    } catch (error) {
    setLoading(false);
    }
}
  
useEffect(() =>{
    setTimeout(() =>{
    fetchUsers();
},3000);
},  []);

if(loading){
    return <p className='click'> Loading....</p>;
}


  if(!loading) {
    return (
    <div className="users">
        <h1>Github Users</h1>
        <ul>
            {users.map((user) =>  {
                const { id ,avatar_url, login, html_url } = user;
                
                return (
                   <li key={id}>
                     <img src={avatar_url} alt={login}  /> 
                     <a href ={html_url} target='blank' className='profile-btn'>Profile</a>
                </li>
            ); 
            }) }
        </ul>

    </div>
);
}
}