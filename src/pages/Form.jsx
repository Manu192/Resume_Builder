import React, {useState} from 'react'
import StepperComponent from '../Components/StepperComponent'
import Preview from '../Components/Preview'

function Form() {
  const [resumeData,setResumeData] = useState({
    name: "",
    jobTitle: "",
    email: "",
    location: "",
    phoneNumber: "",
    github: "",
    linkedIn:"",
    portfolio: "",
    courseName: "",
    college: "",
    university: "",
    Year: "",
    jobeRole: "",
    companyName: "",
    companyLocation: "",
    duration:"",
    skills: [],
    summary: "",
  })

  const [isFinished, setIsFinished] = useState(false);
  const [EditID, setEditID] = useState("");
  return (
    <>
    
      <div className="container mt-4">
        {
      isFinished? <div className="row">
            <div className="col-md-3">

            </div>
            <div className="col-md-6">
                <Preview resumeData ={resumeData} EditID={EditID} isFinished={isFinished}/>
            </div>
            <div className="col-md-3">

            </div>
        </div>
        :<div className="row">
            <div className="col-md-6">
                <StepperComponent setEditID={setEditID} resumeData ={resumeData} setResumeData={setResumeData} setIsFinished={setIsFinished}/>
            </div>
            <div className="col-md-6">
                <Preview resumeData ={resumeData} setResumeData={setResumeData}/>
            </div>
        </div>
    }
      </div>
    </>
  )
}

export default Form
