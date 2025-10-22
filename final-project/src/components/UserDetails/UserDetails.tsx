import React, { FC, useEffect, useState } from 'react';
import './UserDetails.scss';
import { useDispatch, useSelector } from 'react-redux';
import { NewUserModel } from '../../models/NewUserModel';
import { PutUser } from '../../services/UserService';
import { userLogin } from '../../redux/slices/userSlice';
import { setMessage } from '../../redux/slices/messageSlice';

interface UserDetailsProps { }

const UserDetails: FC<UserDetailsProps> = () => {
  const user = useSelector((state: any) => state.user.userDetails);
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState<NewUserModel | null>(null);

  useEffect(() => {
    if (user) {
      setForm({
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        password: user.password,
        city: user.city,
        isAdmin: user.isAdmin
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!form) return;
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!form) {
      alert("הנתונים עדיין בטעינה, נסי שוב בעוד רגע");
      return;
    }
    try {
      const updatedUser = await PutUser(form);
      dispatch(userLogin(updatedUser.data));
      dispatch(setMessage({ type: 'success', text: 'העדכון נקלט במערכת' }));
      setIsEditing(false);
    } catch (error) {
      dispatch(setMessage({ type: 'error', text: 'שגיאה בעת עדכון הפרטים' }));
    }
  };
  return (
    <div className="UserDetails">
      {user && form ? (
        <div className="user-box">
          <h1>פרטי המשתמש</h1>
          {isEditing ? (
            <>
              <label>שם מלא</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} />

              <label>כתובת אימייל</label>
              <input name="email" value={form.email} onChange={handleChange} />

              <label>סיסמה</label>
              <input name="password" value={form.password} onChange={handleChange} />

              <label>עיר</label>
              <input name="city" value={form.city} onChange={handleChange} />

              <button onClick={handleSave}>שמור</button>
            </>
          ) : (
            <>
              <label>שם מלא</label>
              <p>{user.fullName}</p>

              <label>כתובת אימייל</label>
              <p>{user.email}</p>

              <label>סיסמה</label>
              <p>{user.password}</p>

              <label>עיר</label>
              <p>{user.city}</p>

              <button onClick={() => setIsEditing(true)}>עריכת פרטי משתמש</button>
            </>
          )}
        </div>
      ) : (
        <p>טוען פרטי משתמש...</p>
      )}
    </div>
  );

};

export default UserDetails;
