export interface Option {

    id?:number;

    text:string;

    isCorrect:boolean;
}



export interface Question {

    id?:number;

    text:string;

    type:string;

    options:Option[];

}



export interface Quiz {

    id:number;

    title:string;

    questions?:Question[];

    questionsCount?:number;

}