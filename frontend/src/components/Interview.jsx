const Interview = ({ skipquestion, endinterview}) => {
    return <>
        <button onClick={skipquestion}>Skip Question</button>
        <button onClick={endinterview}>End Interview</button>
    </>
}

export default Interview