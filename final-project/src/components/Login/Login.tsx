import React, { FC, useState } from 'react';
import './Login.scss';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { LoginUserModel } from '../../models/LoginUserModel';
import { GetUserByPassword, PostUser } from '../../services/UserService';
import { NewUserModel } from '../../models/NewUserModel';
import { useDispatch, useSelector } from 'react-redux';
import { userLogin } from '../../redux/slices/userSlice';
import { setMessage } from '../../redux/slices/messageSlice';

interface LoginProps { }

const Login: FC<LoginProps> = () => {
  const mystore = useSelector((allStore) => allStore)
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isNewUser, setIsNewUser] = useState(false);

  const handleLogin = async () => {
    try {
      const user = await GetUserByPassword(loginForm.values.email, loginForm.values.password);
      if (user) {
        dispatch(userLogin(user))
        navigate('/navBar');
      } else {
        dispatch(setMessage({ type: 'error', text: 'אינך רשום במערכת המשתמשים, אנא הירשם' }));
      }
    } catch (error) {
      console.error("שגיאה בהתחברות:", error);
    }
  };

  const handleNew = async () => {
    try {
      const postUserResponse = await PostUser(
        newForm.values.fullName,
        newForm.values.email,
        newForm.values.password,
        newForm.values.city,
        false
      );
      if (postUserResponse.status === 201) {
        const user = postUserResponse.data;
        console.log("משתמש חדש עם מזהה:", typeof (user.id), user.id);
        dispatch(userLogin(user))
        console.log("PostUser returned:", postUserResponse.status, postUserResponse.data);

        navigate('/navBar');
      } else {
        dispatch(setMessage({ type: 'error', text: 'אחד מהשדות שהזנת שגויים' }));
      }
    } catch (error) {
      console.error("שגיאה בהרשמה:", error);
    }
  };

  const loginForm = useFormik({
    initialValues: new LoginUserModel(),
    onSubmit: handleLogin,
    validationSchema: yup.object().shape({
      email: yup.string().email("כתובת מייל לא תקינה").required("שדה חובה"),
      password: yup.string()
        .required("יש להזין סיסמא תקינה")
        .matches(/^(?=.*[a-z])(?=.*\d)[a-z\d]{5}$/, "הסיסמא חייבת להכיל 5 תווים, כולל אותיות קטנות באנגלית וספרות")
    })
  });

  const newForm = useFormik({
    initialValues: new NewUserModel(),
    onSubmit: handleNew,
    validationSchema: yup.object().shape({
      fullName: yup.string()
        .required("יש להזין שם מלא")
        .test("is-full-name", "יש להזין שם פרטי ושם משפחה", value => !!value && value.trim().split(" ").length >= 2),
      email: yup.string().required("יש להזין כתובת מייל").email("כתובת מייל לא תקינה"),
      password: yup.string()
        .required("יש להזין סיסמא תקינה")
        .matches(/^(?=.*[a-z])(?=.*\d)[a-z\d]{5}$/, "הסיסמא חייבת להכיל 5 תווים, כולל אותיות קטנות באנגלית וספרות"),
      city: yup.string().required("יש להזין עיר מגורים"),
    })
  });

  return (
    <div className="login-page">
      <div className="overlay">
        <h1 className="brand-title">מסעדה חלבית</h1>
        <div className="login-wrapper">
          <h2 className="form-title">{isNewUser ? "הרשמת משתמש חדש" : "כניסת משתמש קיים"}</h2>

          <form onSubmit={isNewUser ? newForm.handleSubmit : loginForm.handleSubmit}>
            {isNewUser ? (
              <>
                <div className="form-group">
                  <label htmlFor="fullName">שם מלא</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className="form-control large-input"
                    onChange={newForm.handleChange}
                    value={newForm.values.fullName}
                  />
                  {newForm.errors.fullName && <small className="text-danger">{newForm.errors.fullName}</small>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">כתובת אימייל</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control large-input"
                    onChange={newForm.handleChange}
                    value={newForm.values.email}
                  />
                  {newForm.errors.email && <small className="text-danger">{newForm.errors.email}</small>}
                </div>

                <div className="form-group">
                  <label htmlFor="password">סיסמה</label>
                  <input
                    id="password"
                    name="password"
                    type="text"
                    className="form-control large-input"
                    onChange={newForm.handleChange}
                    value={newForm.values.password}
                  />
                  {newForm.errors.password && <small className="text-danger">{newForm.errors.password}</small>}
                </div>

                <div className="form-group">
                  <label htmlFor="city">עיר</label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    className="form-control large-input"
                    onChange={newForm.handleChange}
                    value={newForm.values.city}
                  />
                  {newForm.errors.city && <small className="text-danger">{newForm.errors.city}</small>}
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="email">כתובת אימייל</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control large-input"
                    onChange={loginForm.handleChange}
                    value={loginForm.values.email}
                  />
                  {loginForm.errors.email && <small className="text-danger">{loginForm.errors.email}</small>}
                </div>

                <div className="form-group">
                  <label htmlFor="password">סיסמה</label>
                  <input
                    id="password"
                    name="password"
                    type="text"
                    className="form-control large-input"
                    onChange={loginForm.handleChange}
                    value={loginForm.values.password}
                  />
                  {loginForm.errors.password && <small className="text-danger">{loginForm.errors.password}</small>}
                </div>
              </>
            )}

            <button type="submit" className="gold-button">
              {isNewUser ? "הירשם והיכנס" : "היכנס"}
            </button>
          </form>

          <div className="text-center">
            <button
              className="gold-button-outline"
              onClick={() => setIsNewUser(!isNewUser)}
            >
              {isNewUser ? "יש לך חשבון? התחבר" : "אין לך חשבון? הירשם"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
