import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { deleteresumeAPI, getAllresumeAPI } from '../Service/allAPI';
import { MdDeleteForever } from "react-icons/md";


function History() {

  const [resumeData, setResumeData] = useState([]);

  const getResume = async () => {
    // api call
    try {
      const result = await getAllresumeAPI();
      console.log(result.data);
      setResumeData(result.data);
    } catch (error) {
      console.log("Error fetching resume data:", error);

    }
    console.log("Resume Data:", resumeData);
    // setResumeData(result.data);

  }

  const handleDelete = async (id) => {
    // console.log(id);
    try {
      const result = await deleteresumeAPI(id)
      console.log(result);
      getResume();
      // alert("Resume deleted successfully");

    } catch (error) {
      console.log("Error deleting resume:", error);
    }
  }
  useEffect(() => {
    getResume();
  }, [])
  return (
    <>

      <div className="py-4">
        <h1 className="text-center">Resume Download History</h1>
        <div className="d-flex justify-content-end me-3"> <Link to={'/'}> <button className='btn btn-primary'>Back</button></Link> </div>

        <div className="row">
          {resumeData.length > 0 ? (resumeData.map((item,index) => (
            <div className="col-md-3 mb-3">
              <Card style={{ width: '100%' }}>
                <Card.Body>
                  <div className="d-flex justify-content-end">
                    <span className='btn  ' onClick={() => handleDelete(item?.id)}>
                      <MdDeleteForever className='text-danger' />

                    </span>
                  </div>
                  <Card.Title>{item?.name}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">{item?.jobTitle}</Card.Subtitle>
                  <Card.Title>Course</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">{item?.college} | {item.university} | {item?.Year}</Card.Subtitle>
                </Card.Body>
              </Card>
            </div>
          ))) : 'No Resumes Found'}

        </div>
      </div>


    </>
  )
}

export default History
