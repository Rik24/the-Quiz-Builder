import type { Request, Response } from "express";
import prisma from "../prisma.js";


// POST /quizzes
export const createQuiz = async (
    req: Request,
    res: Response
) => {
    console.log("CREATE QUIZ REQUEST");
    console.log(req.body);

    try {
        const { title, questions } = req.body;
        if (!title || !questions || !questions.length) {
            return res.status(400).json({
                message: "Title and questions are required"
        });
}

        const quiz = await prisma.quiz.create({
            data: {
                title,

                questions: {
                    create: questions.map((question: any) => ({
                        text: question.text,
                        type: question.type,

                        options: {
                            create: question.options || []
                        }
                    }))
                }
            },

            include: {
                questions: {
                    include: {
                        options: true
                    }
                }
            }
        });


        res.json(quiz);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Error creating quiz"
        });
    }
};



// GET /quizzes
export const getQuizzes = async (
    req: Request,
    res: Response
) => {

    try {

        const quizzes = await prisma.quiz.findMany({

            include: {
                _count: {
                    select: {
                        questions: true
                    }
                }
            }

        });


        const result = quizzes.map((quiz: { id: number; title: string; _count: { questions: number } }) => ({
            id: quiz.id,
            title: quiz.title,
            questionsCount: quiz._count.questions
        }));


        res.json(result);


    } catch(error){

        res.status(500).json({
            message:"Error getting quizzes"
        });

    }
};




// GET /quizzes/:id
export const getQuizById = async (
    req: Request,
    res: Response
)=>{

    try{

        const id = Number(req.params.id);


        const quiz = await prisma.quiz.findUnique({

            where:{
                id
            },

            include:{
                questions:{
                    include:{
                        options:true
                    }
                }
            }

        });


        if(!quiz){
            return res.status(404).json({
                message:"Quiz not found"
            });
        }


        res.json(quiz);


    }catch(error){

        res.status(500).json({
            message:"Error getting quiz"
        });

    }

};




// DELETE /quizzes/:id
export const deleteQuiz = async (
    req:Request,
    res:Response
)=>{

    try{

        const id = Number(req.params.id);


        await prisma.option.deleteMany({
            where:{
                question:{
                    quizId:id
                }
            }
        });


        await prisma.question.deleteMany({
            where:{
                quizId:id
            }
        });


        await prisma.quiz.delete({
            where:{
                id
            }
        });


        res.json({
            message:"Quiz deleted"
        });


    }catch(error){

        res.status(500).json({
            message:"Error deleting quiz"
        });

    }

};