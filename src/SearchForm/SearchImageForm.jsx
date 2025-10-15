import { Field, Form, Formik } from 'formik';
import React from 'react';
import './SearchImageForm.css'; // додаємо файл стилів

const SearchImageForm = ({ submit }) => {
  const handleSubmit = (values, actions) => {
    submit(values.query);
    actions.resetForm();
  };

  return (
    <Formik initialValues={{ query: '' }} onSubmit={handleSubmit}>
      <Form className="search-form">
        <Field
          name="query"
          placeholder="Search images..."
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </Form>
    </Formik>
  );
};

export default SearchImageForm;
