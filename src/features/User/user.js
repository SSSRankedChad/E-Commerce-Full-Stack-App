import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AvatarCircle from '@mui/material/Avatar';
import TextInput from '@mui/material/TextField';
import Loader from '../../components/Loader/loader.js';
import Alert from '@mui/material/Alert';
import Navbar from '../../components/Navbar/navbar.js';
import Button from '@mui/material/Button';
import {
  loadUserById, updateUser, selectUser, selectUserId, selectUserLoading, selectUserLoadingError,
  selectUpdatingUser, selectUpdateUserSuccess, selectUpdateUserError, selectChangePasswordSuccess, selectChangePasswordError,
  selectLoginSuccess, clearUserStatusUpdates
} from '../../store/User/userSlice.js';
import { useSelector, useDispatch } from 'react-redux';
import "./user.css";

const User = () => {
  const user = useSelector(selectUser);
  const userId = useSelector(selectUserId) || user.id;
  const [username, setUsername] = useState(user.username);
  const [firstname, setFirstName] = useState(user.firstname);
  const [lastname, setLastName] = useState(user.lastname);
  const [gender, setGender] = useState(user.gender);
  const genderList = ["Male", "Female", "Other"];
  const states = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'];
  const [phone_num, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [street_address, setStreetAddress] = useState(user.street_address);
  const [city, setCity] = useState(user.city);
  const [state, setState] = useState(user.state);
  const [zip, setZip] = useState(user.zip_code);
  const [password, setPassword] = useState(user.password);
  const [passMatch, setPassMatch] = useState('');
  const passwordMatch = user.password === passMatch;
  const userLoading = useSelector(selectUserLoading);
  const loadUserError = useSelector(selectUserLoadingError);
  const updatingUser = useSelector(selectUpdatingUser);
  const updateUserSuccess = useSelector(selectUpdateUserSuccess);
  const updateUserError = useSelector(selectUpdateUserError);
  const changePasswordSuccess = useSelector(selectChangePasswordSuccess);
  const changePasswordError = useSelector(selectChangePasswordError);
  const loginSuccess = useSelector(selectLoginSuccess);
  const dispatch = useDispatch();


  const userProfile = {
    firstname,
    lastname,
    username,
    phone_num,
    gender,
    city,
    state,
    zip,
    password,
    email,
  }

  const handleChange = ({ target }) => {
    if (target.name === "username") {
      setUsername(target.value);
    }
    if (target.name === "email") {
      setEmail(target.value);
    }
    else if (target.name === "password") {
      setPassword(target.value);
    }
    else if (target.name === 'gender') {
      setGender(target.value);
    }
    else if (target.name === 'phonenumber') {
      setPhone(target.value);
    }
    else if (target.name === 'city') {
      setCity(target.value);
    }
    else if (target.name === 'date_of_birth') {
      setDob(target.value);
    }
    else if (target.name === 'firstname') {
      setFirstName(target.value);
    }
    else if (target.name === 'lastname') {
      setLastName(target.value);
    }
    else if (target.name === 'streetaddress') {
      setStreetAddress(target.value);
    }
    else if (target.name === 'zip') {
      setZip(target.value);
    }
    else if (target.name === 'password_match') {
      setPassMatch(target.value);
    }
    else if (target.name === "state") {
      setState(target.value);
    }
    else if (target.name === "phone_num") {
      setPhone(target.value);
    }
  };

  const handleClick = (e) => {
    e.preventDefault();
    dispatch(updateUser({ userId, userProfile }));
  };

  useEffect(() => {
    dispatch(clearUserStatusUpdates())
  }, [dispatch]);

  useEffect(() => {
    if (userId) {
      dispatch(loadUserById(userId));
    }
  }, [dispatch, userId]);

  if (userLoading || updatingUser) {
    return (
      <div className="Info__loading__container">
        <Loader />
      </div>
    );
  };

  return (
    <section className="user__container">
      <Navbar />
      <form className="user__info__form" onSubmit={handleClick}>
        {loginSuccess && <Alert severity="error" msg={loadUserError} onClose={(() => dispatch(clearUserStatusUpdates()))} />}
        {updateUserSuccess && <Alert severity="error" msg={updateUserError} onClose={(() => dispatch(clearUserStatusUpdates()))} />}
        <h3 className="profile_title">{`Welcome, ${user.username}!`}</h3>
        <AvatarCircle />
        <p> Username: </p><TextInput name="username" value={username} onChange={handleChange} placeholder="Username" /><p> Last Name: </p><TextInput name="firstname" placeholder="First Name" value={firstname} onChange={handleChange} />
        <p> First Name: </p><TextInput name="firstname" placeholder="First Name" value={firstname} placholder="First Name" onChange={handleChange} /> <p> Phone Number: </p> <TextInput type="tel" id="phone_num" name="phone_num" value={phone_num} pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}" placeholder="Enter your phone number" onChange={handleChange} />
        <p> Street Address: </p><TextInput name="street_address" placeholder="Street Address" value={street_address} onChange={handleChange} /> <p> City: </p><TextInput name="city" placeholder="City" value={city} onChange={handleChange} /> <p> Zip Code: </p> <TextInput name="zip" value={zip} onChange={handleChange} />
        <p> Select your state: </p>
        <select name="state" value={state} onChange={handleChange}>
          {states.map((state, i) => <option key={`${state}___${i}`} value={state}>{state}</option>)}
        </select>
        <p> Choose gender: </p>
        <select name="gender" value={gender} onChange={handleChange}>
          {genderList.map((gender, i) => <option key={`${gender}___${i}`} value={gender}>{gender}</option>)}
        </select>

        <section className="change__password__container">
          <h3 className> Change Password </h3>
          {changePasswordSuccess && <Alert severity="error" msg={changePasswordError} onClose={(() => dispatch(clearUserStatusUpdates()))} />}
          <TextInput name="password_match" value={passMatch} type="password" onChange={handleChange} placeholder="Enter your password" />
          {passwordMatch && <TextInput name="password" value={password} type="password" onChange={handleChange} placeholder="Enter new password" />}
        </section>
        <Button id="updateuser-button" name="Update User" onClick={handleClick}> Update Account </Button>
        <Link to='/orders'><p className="order__link"> View order history</p></Link>
        <Link to='/home'><p className="home__link">Home</p></Link>
      </form>
    </section>
  );
}

export default User;
