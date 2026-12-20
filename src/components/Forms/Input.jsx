import { Field } from 'formik';
import classNames from 'classnames';

import styles from './FormStyles.module.sass';

function Input ({ name, label, ...restProps }) {
  return (
    <Field name={name}>
      {({ field, form, meta: { error, touched } }) => {
        const inputStyles = classNames(styles.input, {
          [styles.valid]: !error && touched,
          [styles.invalid]: error && touched,
        });

        return (
          <label className={styles.label}>
            <span className={styles.labelText}>{label}</span>
            <input className={inputStyles} {...restProps} {...field} />
            {error && touched && <span className={styles.error}>{error}</span>}
          </label>
        );
      }} 
    </Field>
  );
}

export default Input;
