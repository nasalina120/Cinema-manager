import { Field } from 'formik';
import classNames from 'classnames';

import styles from './FormStyles.module.sass';

function InputImg ({ name, label, ...restProps }) {
  return (
    <Field name={name}>
      {({ form, meta: { error, touched } }) => {
        const inputStyles = classNames(styles.input, {
          [styles.valid]: !error && touched,
          [styles.invalid]: error && touched,
        });

        return (
          <label className={styles.label}>
            <span className={styles.labelText}>{label}</span>
            <input
              type='file'
              className={inputStyles}
              name={name}
              {...restProps}
              onChange={e => form.setFieldValue(name, e.currentTarget.files[0])}
              onBlur={() => form.setFieldTouched(name, true)}
            />
            {error && touched && <span className={styles.error}>{error}</span>}
          </label>
        );
      }}
    </Field>
  );
}

export default InputImg;