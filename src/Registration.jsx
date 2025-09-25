import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";


function Registration() {
    // Validation 
    const validationSchema = Yup.object({
        name: Yup.string().required("Name is required"),
        address: Yup.string().required("Address is required"),
        mobile: Yup.string()
            .matches(/^[0-9]{10}$/, "Mobile must be 10 digits")
            .required("Mobile number is required"),
        email: Yup.string()
            .email("Invalid email format")
            .required("Email is required"),
        gender: Yup.string().required("Gender is required"),
        dob: Yup.date()
            .max(new Date(), "DOB cannot be in the future")
            .max(
                new Date(new Date().setFullYear(new Date().getFullYear() - 15)),
                "You must be at least 15 years old for admission"
            )
            .required("Date of birth is required"),

        course: Yup.string().required("Please select a course"),
    });

    // Initial values
    const initialValues = {
        name: "",
        address: "",
        mobile: "",
        email: "",
        gender: "",
        dob: "",
        course: "",
    };

    // Submit handler
    const onSubmit = (values, { resetForm }) => {
        alert(
            `Data stored successfully!\n\nName: ${values.name}\nAddress: ${values.address}\nMobile: ${values.mobile}\nEmail: ${values.email}\nGender: ${values.gender}\nDOB: ${values.dob}\nCourse: ${values.course}`
        );
        resetForm();
    };

    return (
        <>

            <div className="container-fluid min-vh-100 py-5">
                <div >
                    <h5 className="text-center mb-5 fw-semibold" style={{ fontFamily: 'Playwrite AU QLD' }}>
                        Higher Secondary Admission Form
                    </h5>
                </div>


                <div className=" d-flex align-items-center justify-content-center">
                    <div className="row shadow-lg rounded bg-white overflow-hidden col-md-8 col-lg-6 ">

                        <div className="col-12 col-md-6 p-0">
                            <img
                                src="https://static.vecteezy.com/system/resources/previews/004/261/180/original/account-login-line-icon-new-user-register-free-vector.jpg"
                                alt="Admission"
                                className="img-fluid"
                                style={{ objectFit: "cover", borderRadius: "8px 0 0 8px", height: '100%' }}
                            />
                        </div>


                        <div className="col-md-6 p-4">
                            <Formik
                                initialValues={initialValues}
                                validationSchema={validationSchema}
                                onSubmit={onSubmit}
                            >
                                {({ resetForm }) => (
                                    <Form>
                                        {/* Name */}
                                        <div className="mb-1">
                                            <label className="form-label">Name</label>
                                            <Field type="text" name="name" className="form-control" />
                                            <ErrorMessage
                                                name="name"
                                                component="div"
                                                className="text-danger small"
                                            />
                                        </div>

                                        {/* Address */}
                                        <div className="mb-1">
                                            <label className="form-label">Address</label>
                                            <Field
                                                as="textarea"
                                                name="address"
                                                className="form-control"
                                            />
                                            <ErrorMessage
                                                name="address"
                                                component="div"
                                                className="text-danger small"
                                            />
                                        </div>

                                        {/* Mobile */}
                                        <div className="mb-1">
                                            <label className="form-label">Mobile</label>
                                            <Field type="tel" name="mobile" className="form-control" />
                                            <ErrorMessage
                                                name="mobile"
                                                component="div"
                                                className="text-danger small"
                                            />
                                        </div>

                                        {/* Email */}
                                        <div className="mb-1">
                                            <label className="form-label">Email</label>
                                            <Field type="email" name="email" className="form-control" />
                                            <ErrorMessage
                                                name="email"
                                                component="div"
                                                className="text-danger small"
                                            />
                                        </div>

                                        {/* Gender */}
                                        <div className="mb-1">
                                            <label className="form-label">Gender</label>
                                            <div>
                                                <label className="me-3">
                                                    <Field type="radio" name="gender" value="Male" /> Male
                                                </label>
                                                <label className="me-3">
                                                    <Field type="radio" name="gender" value="Female" /> Female
                                                </label>
                                                <label>
                                                    <Field type="radio" name="gender" value="Other" /> Other
                                                </label>
                                            </div>
                                            <ErrorMessage
                                                name="gender"
                                                component="div"
                                                className="text-danger small"
                                            />
                                        </div>

                                        {/* DOB */}
                                        <div className="mb-1">
                                            <label className="form-label">Date of Birth</label>
                                            <Field type="date" name="dob" className="form-control" />
                                            <ErrorMessage
                                                name="dob"
                                                component="div"
                                                className="text-danger small"
                                            />
                                        </div>

                                        {/* Course */}
                                        <div className="mb-1">
                                            <label className="form-label">Course</label>
                                            <Field as="select" name="course" className="form-select">
                                                <option value="">Select a course</option>
                                                <option value="Biology">Biology</option>
                                                <option value="Computer Science">Computer Science</option>
                                                <option value="Commerce">Commerce</option>
                                                <option value="Humanities">Humanities</option>
                                            </Field>
                                            <ErrorMessage
                                                name="course"
                                                component="div"
                                                className="text-danger small"
                                            />
                                        </div>

                                        {/* Buttons */}
                                        <div className="d-flex justify-content-between mt-5">
                                            <button type="submit" className="btn btn-success">
                                                Register
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => resetForm()}
                                                className="btn btn-danger"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </Form>
                                )}
                            </Formik>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Registration;
