import { useEffect, useState } from "react";
import { APP_CONSTANT } from "../util/constant";
import StartInterview from "../components/StartInterview";
import { playAudio } from "../util/audio";
import { reportAPI, startInterviewAPI, submitAPI, endInterviewAPI } from "../services/interview";
import Interview from "../components/Interview";
import {useSpeechToText} from "../hooks/useSpeechToText";
//import Report from "../components/Report"

const InterviewPage = () => {

  const [sessionId, setSessionId] = useState(null);
  const [status, setStatus] = useState(APP_CONSTANT.IDLE);
  const [question, setQuestion] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const onAutoSubmit = async (finalText) => {
    if(!finalText.trim()) {
        return;
    }
    // submit endpoint

    const payload = {
        "session_id": sessionId,
        "answer": finalText,
        "skip": false
    }

    const data = await submitAPI(payload);
    
    if(data.interviewEnded){
        // Report generate
        finishInterview();
    } else {
        // ask next question
        setQuestion(data.nextQuestion);
        setStatus(APP_CONSTANT.ASKING);
    }
  }
  const { startListening, stopListening } = useSpeechToText((onAutoSubmit));

  const finishInterview = async () => {
     setStatus(APP_CONSTANT.COMPLETED);
     // Call report endpoint
     const data = await reportAPI(sessionId);

     if(!data){
        return;
     }

     setReport(data.result)
  }

  const endinterview = async () => {
    // todo endinterview
    await endInterviewApi(sessionId);
    await finishInterview();

  }

  const skipquestion = async () => {
    // todo skip question

    stopListening();
    
    const payload = {
        "session_id": sessionId,
        "answer": "",
        "skip": true
    }

    const data = await submitApi(payload);
    
    if(data.interviewEnded){
        // Report generate
        finishInterview();
    } else {
        // ask next question
        setQuestion(data.nextQuestion);
        setStatus(APP_CONSTANT.ASKING);
    }



  }

  useEffect(() => {
      if(status === APP_CONSTANT.ASKING){
        playAudio(question, () => {
            setStatus(APP_CONSTANT.LISTENING);

            // Todo: STT
        })
      }
  },[status, question])

  const startInterview = async () => {
    try {
      setLoading(true);
      // start endpoint call 
      const data = await startInterviewAPI();

      if (!data) {
        console.error("Something went wrong");
        return;
      }

      const sessionIdValue = data.session_id ?? data.sessionId;
      const firstQuestion = data.firstQuestion ?? data.question ?? data.first_question;
      const introText = data.introText ?? data.intro_text ?? data.intro?.text ?? data.intro?.content;

      // response sessionId, status, question
      setSessionId(sessionIdValue);
      setQuestion(firstQuestion);
      setStatus(APP_CONSTANT.INTRO);

      if (!introText) {
        setStatus(APP_CONSTANT.ASKING);
        return;
      }
      // play Text to speech
      playAudio({ text: introText }, () => {
        setStatus(APP_CONSTANT.ASKING);
      });

    } catch (error) {
      console.error("Failed to start interview:", error);
      setStatus(APP_CONSTANT.IDLE);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {status === APP_CONSTANT.IDLE && <StartInterview onClick={startInterview} />}

      { (status === APP_CONSTANT.ASKING || APP_CONSTANT.LISTENING) && <Interview skipQuestion={skipquestion} endInterview={endinterview} /> }
    </>
  );
};

export default InterviewPage;