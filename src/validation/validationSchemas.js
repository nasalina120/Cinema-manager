import * as yup from 'yup';

const ERROR_MASSAGE = {
  name: 'Must start with a capital letter and contain between 2 and 32 letters in total',
};

export const DIRECTOR_VALIDATION_SCHEMA = yup.object({
  firstName: yup
    .string()
    .trim()
    .matches(/^[A-Z][a-z]{1,31}$/, ERROR_MASSAGE.name)
    .required(),
  lastName: yup
    .string()
    .trim()
    .matches(/^[A-Z][a-z]{1,31}$/, ERROR_MASSAGE.name)
    .required(),
  birthday: yup
    .date()
    .max(new Date(), 'The date cannot be today or in the future.')
    .required(),
  avatar: yup.mixed(),
});
