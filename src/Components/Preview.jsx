import React from 'react'
import Divider from '@mui/material/Divider';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Edit from './Edit';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';


function Preview({ resumeData, EditID,setResumeData,isFinished}) {
  console.log(resumeData);
  const { skills, name, jobTitle, email, location, phoneNumber, github, linkedIn, portfolio, courseName, college, university, Year, jobeRole, companyName, companyLocation, duration, summary } = resumeData

const downloadPDF = async() => {
  const input = document.getElementById('result');// to get the id
  const canvas = await html2canvas(input, { scale: 2 }); // conver the selected html to canvas ( screenshot)
  const imageData = canvas.toDataURL('image/png'); //convert canvas to image URL
  // PDF
const PDF =new jsPDF('p', 'pt', 'a4'); // create a new PDF document
const PDFwidth = PDF.internal.pageSize.getWidth(); // get the width of the PDF
const PDFheight =(canvas.height * PDFwidth) / canvas.width; // calculate the height of the PDF based on the width and height of the canvas
PDF.addImage(imageData, 'PNG', 0, 0, PDFwidth, PDFheight); // add the image to the PDF
PDF.save(`${name || 'resume'}.pdf`); // save the PDF with the name

}
  return (
    <>

      <div className="d-flex justify-content-end gap-5 mt-5">
        
        {isFinished && <div className='d-flex gap-5'>
          <button onClick={downloadPDF} className='btn btn-primary'><FaFileDownload /></button>
        <Edit EditID={EditID} setResumeData={setResumeData}/>
        </div>}
        
        <Link to={'/history'}><button className='btn btn-primary'><FaHistory /></button></Link>
        <Link to={"/"}><button className='btn btn-primary'>Back</button></Link>
      </div>

      <div id='result' className="mx-5 my-3 shadow  shadow-lg  rounded-5 px-5 pb-5">

        <div className="text-center">
          {!name ? (<h2 className='text-muted'>Your Name</h2>
          ) : (<h2 className="pt-3">{name}</h2>
          )}
          <span className="pt-2 text-primary">{jobTitle}</span>
        </div>
        <div className="text-center mt-2">
          <h6>{phoneNumber || '123456'} | {email || 'example@gmail.com'} | {location || 'Location'}</h6>
        </div>
        <div className="mt-2 text-center">
          <a className="me-3 ms-3" href={github} target='_blank'>
            GitHub
          </a>{" "}
          |
          <a className="me-3 ms-3" href={linkedIn}  target='_blank'>
            Linkedin
          </a>{" "}
          |
          <a className="me-3 ms-3" href={portfolio}  target='_blank'>
            Portfolio
          </a>
        </div>
        <div className="mt-3">
          <Divider>Summary</Divider>
          <p style={{ textAlign: "justify" }}>
            {summary || "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, cumque. Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, cumque. Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, cumque." }
          </p>
        </div>

        <div className="mt-3 text-center">
          <Divider>Education</Divider>
          <h6 className="mt-2">B.Tech</h6>
          <h6>{college ||" your college"} | {university || 'Your university'} | {Year ||'year of passout'}</h6>
        </div>

        <div className="mt-3 text-center">
          <Divider>Professional Experience</Divider>
          <h6 className="mt-2">MERN FULL STACK</h6>
          <h6>{companyName || 'companyname'} |{companyLocation ||'Company location'} | {duration || 'Duration'}</h6>
        </div>
        <div className="mt-3 text-center">
          <Divider>Skills</Divider>
         
          <div className="m-2 gap-3">
            {skills.map((item) =>
            <button className='btn btn-primary me-3'>{item}</button>
          )}
            
          </div>
        </div>
      </div>


    </>
  )
}

export default Preview
