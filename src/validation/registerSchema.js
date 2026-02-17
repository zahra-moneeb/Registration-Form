import * as yup from "yup";

export const registSchema = yup.object({
    fullname: yup
    .string()
    .min(4, "full name must be at least 4 charachters")
    .required("full name is required"),

    email: yup
    .string()
    .required("email is requird")
    .email("Please enter a valid email"),

    password: yup
    .string()
    .required("password is required")
    .min(6, "at least 6 charachters"),

    confirmPassword: yup
    .string()
    .required("this field is required")
    .oneOf([yup.ref("password")], "Password do not match.")





})