"use client";


import {useEffect,useState} from "react";
import api from "@/services/api";
import {Quiz} from "@/types/quiz";


export default function QuizDetail({
    params
}: {
    params: Promise<{id:string}>
}) {


    const [quiz,setQuiz] = useState<Quiz|null>(null);


    useEffect(()=>{


        async function loadQuiz(){

            const {id} = await params;


            const response = await api.get(`/quizzes/${id}`);


            setQuiz(response.data);

        }


        loadQuiz();


    },[params]);



    if(!quiz){

        return (
            <div>
                Loading...
            </div>
        )

    }



    return (

        <div>


            <h1>
                {quiz.title}
            </h1>



            {
                quiz.questions?.map(question=>(

                    <div key={question.id}>


                        <h3>
                            {question.text}
                        </h3>


                        <p>
                            Type: {question.type}
                        </p>



                        {
                            question.options.map(option=>(

                                <div key={option.id}>

                                    {option.text}

                                </div>

                            ))
                        }



                    </div>


                ))
            }


        </div>

    );


}