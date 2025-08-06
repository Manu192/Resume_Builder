
import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { FaDeleteLeft } from "react-icons/fa6";
import { addresumeAPI } from '../Service/allAPI';
import { toast } from 'react-toastify';


const steps = ['Basic information', 'contact Details', 'Education Details', 'Work Experience', 'Skills & certificates', 'Review & Submit'];
function StepperComponent({ resumeData, setResumeData,setIsFinished,setEditID }) {
    console.log(resumeData);

    const { skills, name, jobTitle, email, location, phoneNumber, github, linkedIn, portfolio, courseName, college, university, Year, jobeRole, companyName, companyLocation, duration, summary } = resumeData


    const [inputSkill, setInputSkill] = useState("");
    console.log(inputSkill)

    const suggestion = ['REACT', 'HTML', 'CSS', 'ANGULAR', 'JAVASCRIPT', 'MERN', 'MEAN']
    const [activeStep, setActiveStep] = useState(0);
    const [skipped, setSkipped] = useState(new Set());



    const addSkill = (addskill) => {
        console.log(addskill);

        if (!addskill) {

            toast.warning("Please enter a skill");
        }
        else {
            if (skills.includes(addskill)) {
                toast.warning("Skill already added");
            } else {
                setResumeData({ ...resumeData, skills: [...skills, addskill] })
            }
            setInputSkill("");

        }
    }



    const isStepOptional = (step) => {
        return step === 1;
    };

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };

    const handleReset = () => {
        setActiveStep(0);
        setResumeData({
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
        })
    };

    const deletesuggestion = (deleteitem) => {
        console.log(`deleting item`, deleteitem);
        setResumeData({ ...resumeData, skills: skills.filter((item) => item !== deleteitem) })
    }

    const handleSubmitResume = async () => {

        if (!name || !jobTitle || !email || !location || !phoneNumber || !github || !linkedIn || !portfolio || !courseName || !college || !university || !Year || !jobeRole || !companyName || !companyLocation || !duration || skills.length === 0 || !summary) {
            toast.warning("Please fill all the fields");
        } else {

            try {
                const result = await addresumeAPI(resumeData);
                console.log(result);
                setEditID(result.data.id);
                if (result.status >= 200 && result.status < 300) {
                    toast.success("Resume added successfully");
                    
        setIsFinished(true);    
                } else {
                    toast.error("Something went wrong, please try again later");
                }

            } catch (err) {
                console.log(`Server Error ${err}`)
                alert(`Server Error PLease try again later`)
            }

            

        }





    }
    const renderStepperComponent = (steps) => {
        switch (steps) {
            case 0: return (
                <>
                    <h5>Personal Informations</h5>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, name: e.target.value })}
                                label="Full name"
                                value={resumeData.name}
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, jobTitle: e.target.value })}

                                label="Job Title"
                                value={resumeData.jobTitle}
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, location: e.target.value })}
                                value={resumeData.location}
                                label="Location"
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>

                    </Grid>

                </>
            )
            case 1: return (<>
                <h5>contact Details</h5>
                <Grid container spacing={2}>
                    <Grid size={12}>
                        <TextField
                            onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
                            value={resumeData.email}
                            label="Email"

                            maxRows={4}
                            variant="standard"
                            fullWidth
                        />
                    </Grid>
                    <Grid size={12}>
                        <TextField
                            onChange={(e) => setResumeData({ ...resumeData, phoneNumber: e.target.value })}
                            value={resumeData.phoneNumber}
                            label="PhoneNumber"
                            maxRows={4}
                            variant="standard"
                            fullWidth
                        />
                    </Grid>
                    <Grid size={12}>
                        <TextField
                            onChange={(e) => setResumeData({ ...resumeData, github: e.target.value })}
                            label="Git-Hub Profile Link"
                            value={resumeData.github}
                            maxRows={4}
                            variant="standard"
                            fullWidth
                        />
                    </Grid>
                    <Grid size={12}>
                        <TextField
                            onChange={(e) => setResumeData({ ...resumeData, portfolio: e.target.value })}
                            label="Portfolio Link"
                            value={resumeData.portfolio}
                            maxRows={4}
                            variant="standard"
                            fullWidth
                        />
                    </Grid>
                    <Grid size={12}>
                        <TextField
                            onChange={(e) => setResumeData({ ...resumeData, linkedIn: e.target.value })}
                            label="Linked-in Profile Link"
                            value={resumeData.linkedIn}
                            maxRows={4}
                            variant="standard"
                            fullWidth
                        />
                    </Grid>
                </Grid>
            </>
            )
            case 2: return (
                <>
                    <h5>Education Details</h5>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, courseName: e.target.value })}
                                label="Course Name"
                                value={resumeData.courseName}
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, college: e.target.value })}
                                label="College Name"
                                value={resumeData.college}
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, university: e.target.value })}
                                value={resumeData.university}
                                label="University"
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, Year: e.target.value })}
                                value={resumeData.Year}
                                label="Year of passing"
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>

                    </Grid>

                </>
            )
            case 3: return (
                <>
                    <h5>Professional Details</h5>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, jobeRole: e.target.value })}
                                value={resumeData.jobeRole}
                                label="Job or Internship"
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, companyName: e.target.value })}
                                value={resumeData.companyName}
                                label="Company Name"
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, companyLocation: e.target.value })}
                                value={resumeData.companyLocation}
                                label="location"
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, duration: e.target.value })}
                                value={resumeData.duration}
                                id="standard-multiline-flexible"
                                label="Duration"
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />
                        </Grid>

                    </Grid>

                </>
            )
            case 4: return (
                <>
                    <h5>Skills & certificates</h5>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                label="Job or Intern-ship"
                                onChange={(e) => setInputSkill(e.target.value)}
                                value={inputSkill}
                                maxRows={4}
                                variant="standard"
                                fullWidth
                            />

                            <Button onClick={() => addSkill(inputSkill)} className='mt-3' variant='outlined'>Add +</Button>
                            <div className=" mt-2">
                                <h5>Suggestions: </h5>

                                <div className="">
                                    {suggestion?.map((item) => (<Button onClick={() => addSkill(item)} className='mt-3 me-3' variant='outlined'>{item}</Button>))}

                                </div>


                                <div className="mt-3">
                                    <h5>Added Skills:</h5>

                                    {
                                        skills?.length > 0 ?
                                            skills?.map((item) => (
                                                <span className='btn btn-primary mb-3 me-3'>{item}<button onClick={() => deletesuggestion(item)} className='btn btn-primary mb-3 me-3'><FaDeleteLeft /> </button></span>

                                            )) : ''
                                    }
                                </div>
                            </div>
                        </Grid>

                    </Grid>

                </>
            )
            case 5: return (
                <>
                    <h5>Proferssional Summary</h5>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
                                value={resumeData.summary}
                                label="Write a short summary of yourself"
                                maxRows={4}
                                multiline
                                variant="standard"
                                fullWidth
                                rows={4}
                            />
                        </Grid>

                    </Grid>

                </>
            )

            default:
                return null;

        }
    }
    return (
        <div>
            <Box sx={{ width: '100%', marginBottom: '5%' }}>
                <Stepper activeStep={activeStep}>
                    {steps.map((label, index) => {
                        const stepProps = {};
                        const labelProps = {};

                        if (isStepSkipped(index)) {
                            stepProps.completed = false;
                        }
                        return (
                            <Step key={label} {...stepProps}>
                                <StepLabel {...labelProps}>{label}</StepLabel>
                            </Step>
                        );
                    })}
                </Stepper>
                {activeStep === steps.length ? (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>
                            All steps completed - you&apos;re finished
                        </Typography>
                        <Box >
                            <Box />
                            <div className="d-flex flex-column justify-content-between "></div>
                            <button className='btn btn-danger me-5' onClick={handleReset}>Reset</button>
                            <button className='btn btn-success me-5' onClick={handleSubmitResume}>Add resume</button>
                        </Box>
                    </React.Fragment>
                ) : (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>

                        {renderStepperComponent(activeStep)}
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Button
                                color="inherit"
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                Back
                            </Button>
                            <Box sx={{ flex: '1 1 auto' }} />
                            {isStepOptional(activeStep) && (
                                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                    Skip
                                </Button>
                            )}
                            <Button onClick={handleNext}>
                                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                            </Button>
                        </Box>
                    </React.Fragment>
                )}
            </Box>
        </div>
    )
}

export default StepperComponent
