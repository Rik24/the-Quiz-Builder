"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";


export default function CreateQuizPage() {


    const router = useRouter();


    const [title,setTitle] = useState("");


    const [questions,setQuestions] = useState<any[]>([
        {
            text:"",
            type:"boolean",
            options:[
                {
                    text:"True",
                    isCorrect:true
                },
                {
                    text:"False",
                    isCorrect:false
                }
            ]
        }
    ]);



    function addQuestion(){

        setQuestions([
            ...questions,
            {
                text:"",
                type:"input",
                options:[]
            }
        ]);

    }




    function updateQuestionText(
        index:number,
        value:string
    ){

        const copy=[...questions];

        copy[index].text=value;

        setQuestions(copy);

    }




    function updateQuestionType(
        index:number,
        value:string
    ){

        const copy=[...questions];


        copy[index].type=value;


        if(value==="boolean"){

            copy[index].options=[
                {
                    text:"True",
                    isCorrect:true
                },
                {
                    text:"False",
                    isCorrect:false
                }
            ];

        }


        if(value==="input"){

            copy[index].options=[];

        }


        if(value==="checkbox"){

            copy[index].options=[
                {
                    text:"Option 1",
                    isCorrect:false
                },
                {
                    text:"Option 2",
                    isCorrect:false
                }
            ];

        }


        setQuestions(copy);

    }





    async function submitQuiz(){


        const response = await api.post(
            "/quizzes",
            {
                title,
                questions
            }
        );


        router.push(
            `/quizzes/${response.data.id}`
        );

    }





    return (

        <div>


            <h1>
                Create Quiz
            </h1>



            <div>

                <label>
                    Quiz title
                </label>


                <input

                    value={title}

                    onChange={
                        e=>setTitle(e.target.value)
                    }

                />


            </div>



            <hr />



            {
                questions.map((question,index)=>(


                    <div key={index}>


                        <h3>
                            Question {index+1}
                        </h3>



                        <input

                            placeholder="Question text"

                            value={question.text}

                            onChange={
                                e=>
                                updateQuestionText(
                                    index,
                                    e.target.value
                                )
                            }

                        />



                        <select

                            value={question.type}

                            onChange={
                                e=>
                                updateQuestionType(
                                    index,
                                    e.target.value
                                )
                            }

                        >

                            <option value="boolean">
                                Boolean
                            </option>


                            <option value="input">
                                Input
                            </option>


                            <option value="checkbox">
                                Checkbox
                            </option>


                        </select>



                    </div>


                ))
            }




            <button
                onClick={addQuestion}
            >
                Add Question
            </button>



            <br/>
            <br/>



            <button
                onClick={submitQuiz}
            >
                Create Quiz
            </button>



        </div>

    );

}