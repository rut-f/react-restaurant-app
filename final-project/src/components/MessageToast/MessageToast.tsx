import React, { FC, useEffect } from 'react';
import './MessageToast.scss';
import { useDispatch, useSelector } from 'react-redux';
import { clearMessage } from '../../redux/slices/messageSlice';
import { Toast, ToastContainer } from 'react-bootstrap';


interface MessageToastProps { }

const MessageToast: FC<MessageToastProps> = () => {
  const message = useSelector((state: any) => state.message);
  const dispatch = useDispatch();

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message, dispatch]);

  if (!message.text) return null;

  return (
    <ToastContainer position="top-center" className="p-3">
      <Toast className={`custom-toast ${message.type}`}>
        <Toast.Body>{message.text}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
}
export default MessageToast;
