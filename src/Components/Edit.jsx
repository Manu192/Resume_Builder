import React, { useEffect } from 'react'
import { TiEdit } from "react-icons/ti";
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import { getAresumeAPI, updateResumeAPI } from '../Service/allAPI';
import { FaDeleteLeft } from "react-icons/fa6";
import { toast } from 'react-toastify';

function Edit({ EditID,setResumeData }) {


    console.log(EditID);
    const [EditInputSkill, setEditInputSkill] = useState("");

    const [editResumeData, setEditResumeData] = useState({
        name: "",
        jobTitle: "",
        email: "",
        location: "",
        phoneNumber: "",
        github: "",
        linkedIn: "",
        portfolio: "",
        courseName: "",
        college: "",
        university: "",
        Year: "",
        jobeRole: "",
        companyName: "",
        companyLocation: "",
        duration: "",
        skills: [],
        summary: "",
        id: ""
    })

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => {
        setShow(true);
        getaResume();
    }

    const getaResume = async () => {
        try {
            const result = await getAresumeAPI(EditID)
            console.log(result)
            setEditResumeData(result.data);
        } catch (error) {
            console.log(error)
        }
    }

    const deletesuggestion = (deleteitem) => {
        console.log(`deleting item`, deleteitem);
        setEditResumeData({ ...editResumeData, skills: editResumeData.skills.filter((item) => item !== deleteitem) })
    }

    const addSkill = (addskill) => {
        console.log(addskill);

        if (!addskill) {

            toast.warning("Please enter a skill");
        }
        else {
            if (editResumeData.skills.includes(addskill)) {
                toast.warning("Skill already added");
            } else {
                setEditResumeData({ ...editResumeData, skills: [...editResumeData.skills, addskill] })
            }
            setEditInputSkill("");

        }
    }

    console.log(editResumeData);

   const handleUpdate = ()=>{
    try{
            const result = updateResumeAPI(EditID, editResumeData);
            console.log(result);
            setResumeData(result.data);
            toast.success("Resume updated successfully");
            handleClose()
    }catch(err){
            console.log(err);
    }
   }
    return (
        <div>
            <button className=" btn btn-primary" onClick={handleShow}>
                <TiEdit />
            </button>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Resume Edit</Modal.Title>
                </Modal.Header>
                <Modal.Body>


                    <div className="mt-5">
                        <h5>Personal Informations</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField

                                    label="Full name"
                                    value={editResumeData?.name}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, name: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Job Title"
                                    value={editResumeData?.jobTitle}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, jobTitle: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Location"
                                    value={editResumeData?.location}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, location: e.target.value })}
                                />
                            </Grid>

                        </Grid>
                    </div>


                    <div className="mt-5">
                        <h5>contact Details</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    label="Email"
                                    value={editResumeData?.email}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, email: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="PhoneNumber"
                                    value={editResumeData?.phoneNumber}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, phoneNumber: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Git-Hub Profile Link"
                                    value={editResumeData?.github}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, github: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Portfolio Link"
                                    value={editResumeData?.portfolio}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, portfolio: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Linked-in Profile Link"
                                    value={editResumeData?.linkedIn}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, linkedIn: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>


                    <div className="mt-5"><h5>Education Details</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    label="Course Name"
                                    value={editResumeData?.courseName}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, courseName: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="College Name"
                                    value={editResumeData?.college}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, college: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="University"
                                    value={editResumeData?.university}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, university: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Year of passing"
                                    value={editResumeData?.Year}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, Year: e.target.value })}
                                />
                            </Grid>

                        </Grid></div>




                    <div className="mt-5">
                        <h5>Professional Details</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    label="Job or Internship"
                                    value={editResumeData?.jobeRole}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, jobeRole: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Company Name"
                                    value={editResumeData?.companyName}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, companyName: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="location"

                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.companyLocation}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, companyLocation: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    value={editResumeData?.duration}
                                    label="Duration"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    onChange={(e) => setEditResumeData({ ...editResumeData, duration: e.target.value })}
                                />
                            </Grid>

                        </Grid>
                    </div>





                    <div className="mt-5">
                        <h5>Skills & certificates</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    label="Job or Intern-ship"
                                    value={EditInputSkill}
                                    onChange={(e) => setEditInputSkill(e.target.value)}
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                />

                                <Button onClick={() => addSkill(EditInputSkill)} className='mt-3' variant='outlined'>Add +</Button>
                                <div className=" mt-2">
                                    <h5>Selected skills: </h5>


                                    <div className="">
                                        {editResumeData?.skills?.map((item) => (<span className='btn btn-primary mb-3 me-3'>{item}<Button onClick={() => deletesuggestion(item)} className='mt-3 me-3 btn-danger outline-danger' variant='outlined'><FaDeleteLeft /></Button ></span>
                                        ))}
                                    </div>


                                    <div className="mt-3">
                                        <h5>Added Skills:</h5>
                                    </div>
                                </div>
                            </Grid>

                        </Grid>
                    </div>


                    <div className="mt-5">
                        <h5>Proferssional Summary</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    label="Write a short summary of yourself"
                                    value={editResumeData?.summary}
                                    maxRows={4}
                                    multiline
                                    variant="standard"
                                    fullWidth
                                    rows={4}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, summary: e.target.value })}
                                />
                            </Grid>

                        </Grid>

                    </div>









                </Modal.Body>
                <Modal.Footer>
                    <Button variant="danger" onClick={handleClose}>
                        Close
                    </Button>
                    <Button onClick={handleUpdate} variant="success">Update</Button>
                </Modal.Footer>
            </Modal>

        </div>
    )
}

export default Edit
