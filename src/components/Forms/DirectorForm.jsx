import { Formik, Form } from 'formik';

import { DIRECTOR_VALIDATION_SCHEMA } from '../../validation/validationSchemas';
import Input from './Input';
import styles from './FormStyles.module.sass';
import InputImg from './InputImg';

const initialValue = {
  firstName: '',
  lastName: '',
  birthday: '',
  avatar: null,
};

const handleAddDirector = values => {};

function DirectorForm () {
  return (
    <Formik
      initialValues={initialValue}
      onSubmit={handleAddDirector}
      validationSchema={DIRECTOR_VALIDATION_SCHEMA}
    >
      {formikProps => (
        <Form className={styles.form}>
          <Input
            label='First name'
            name='firstName'
            type='text'
            placeholder='First name'
          />
          <Input
            label='Last name'
            name='lastName'
            type='text'
            placeholder='Last name'
          />
          <Input
            label='Birthday'
            name='birthday'
            type='date'
            placeholder='Your birthday'
          />
          <InputImg label='avatar' name='avatar' placeholder='Add images' />
          <button type='submit' className={styles.button}>
            Add director
          </button>
        </Form>
      )}
    </Formik>
  );
}

export default DirectorForm;
