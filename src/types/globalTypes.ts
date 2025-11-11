declare global {
  interface Window {
    google: any;
  }
}




export interface QuestionTypes{
                    problem: string,
                    URL: string,
                    URL2: string,
                    _id: string,
                    Done: boolean,
                    Bookmark: boolean,
                    Notes: string
}

export interface AllTopicQuestionTypes{
    completed:number,
    percentCompleted:number,
    position: number,
    questions:QuestionTypes[],
    topicName: string,
    totalQuestions:number,
    __v:number,
    _id:string
}

export interface AllTopicTypes{
             _id: string,
            topicName: string,
            position: number,
            questions:QuestionTypes[],
            __v: number
        
}

export interface TopicType{
    _id:string,
    topicName: string,
    questions: QuestionTypes[]
}

export interface UsersType{
        _id: string,
        name: string,
        email: string,
        progress: number
}

export interface eachUsertopicProgress{
            topicId: string,
            topicName: string,
            totalQuestions: number,
            completed: number,
            percent: number

}
export interface UserProgressType{
    name: string,
    email: string,
    topicProgress:eachUsertopicProgress[]
}