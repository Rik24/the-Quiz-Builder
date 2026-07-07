"use client";


import {useEffect,useState} from "react";
import api from "@/services/api";
import {Quiz} from "@/types/quiz";
import Link from "next/link";



export default function QuizzesPage(){


const [quizzes,setQuizzes]=useState<Quiz[]>([]);



async function loadQuizzes(){

    const response = await api.get("/quizzes");

    setQuizzes(response.data);

}



async function deleteQuiz(id:number){

    await api.delete(`/quizzes/${id}`);

    loadQuizzes();

}



useEffect(()=>{

    loadQuizzes();

},[]);




return (

<div>


<h1>
Quizzes
</h1>



<Link href="/create">
Create quiz
</Link>



{
quizzes.map((quiz)=>(

<div key={quiz.id}>


<Link href={`/quizzes/${quiz.id}`}>

<h2>
{quiz.title}
</h2>

</Link>


<p>
Questions: {quiz.questionsCount}
</p>



<button
onClick={()=>deleteQuiz(quiz.id)}
>
Delete
</button>



</div>


))
}



</div>

)


}