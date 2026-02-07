import React from "react";
import BecomeButton from "../../shared/button/BecomeButton";
import TextInput from "../../shared/input/TextInput";

import Swal from 'sweetalert2'

// AutoComplete
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

import { useDispatch, useSelector } from "react-redux";

import { register } from "../../slices/auth";
import { selectImage } from "../../slices/addImg";
import { useState, useEffect } from "react";
import { getChapters } from "../../slices/auth";
import { getCountries } from "../../slices/auth";
import { useNavigate } from "react-router-dom";

// Date picker
import dayjs from 'dayjs';

import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { clearMessages } from "../../slices/message";
import "./datePicker.css"
const Register = () => {
  const image = useSelector(selectImage);

  //validation
  const [avatarValid, setAvatarvalid] = useState("");
  const [emailValid, setEmailValid] = useState("");
  const [userNameValid, setUserNameValid] = useState("");
  const [firstNameValid, setFirstNameValid] = useState("");
  const [lastNameValid, setLastNameValid] = useState("");
  const [namYouthEmailValid, setNamYouthEmailValid] = useState("");
  const [cityValid, setCityValid] = useState("");
  const [countryValid, setCountryValid] = useState("");
  const [genderIdValid, setGenderIdValid] = useState("");
  const [nationalityValid, setNationalityValid] = useState("");
  const [passwordValid, setPasswordValid] = useState("");
  const [phoneNumberValid, setPhoneNumberValid] = useState("");
  const [postalCodeValid, setPostalCodeValid] = useState("");

  // Edit  profile
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [namYouthEmail, setNamYouthEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dateBirth, setDateBirth] = useState("");
  const [nationality, setNationality] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");

  const [img, setImg] = useState("");

  // Address
  const [country, setCountry] = useState([]);
  const [inputCountry, setInputCountry] = useState('');


  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");

  // National Chapter
  const [countryName, setCountryName] = useState("");

  // Set Password
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Social Media Information
  const [facebookLink, setFacebookLink] = useState("");
  const [twitterLink, setTwitterLink] = useState("");
  const [linkedinLink, setLinkedinLink] = useState("");
  const [instagramLink, setInstagramLink] = useState("");

  // Privacy data
  const [numChecked, setNumChecked] = useState(false);

  const [successful, setSuccessful] = useState(false);

  // Chapters data
  const [chaptersMembers, setChaptersMembers] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Date picker
  const [value, setValue] = useState("");
  // const startOfQ12022 = dayjs('2022-01-01T00:00:00.000');
  const endOfQ12022 = dayjs('2010-03-31T23:59:59.999');
  // const { message } = useSelector((state) => state.message);

  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [validFiles, setValidFiles] = useState(true);


  const {
    message,
    messageEmail,
    messagePassword,
    messageStatus,
    messageAvatar,
    messageUsername,
    messageFirstName,
    messageLastName,
    messageNamYouthEmail,
    messageNationality,
    messagePhoneNumber,
    messageGenderID,
    messageCountry,
    messagePostalCode,
    messageCity,
    messageins,
    messagefb,
    messagetw,
    messageDateOfBirth,
    messageNationalChapter,
    messagelinkedin
  } = useSelector((state) => state.messages);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();


  // const navigate = useNavigate();
  useEffect(() => {
    dispatch(getChapters(countryName)).then(res => {
      setChaptersMembers(res?.payload)
    })
  }, [dispatch]);
  //validation messages

  function handleCheck(event) {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const allChecked = [...checkboxes].every((checkbox) => checkbox.checked);
    setNumChecked(allChecked);
  }

  // useEffect(() => {
  //   if (messageCity) {
  //     dispatch(clearMessagesOnCityChange());
  //   }
  // }, [messageCity]);

  // const [successful, setSuccessful] = useState(false);

  // Chapter find
  const filtered = chaptersMembers?.find(obj => {
    return obj.name === inputValue;
  });
  const chapterId = filtered ? filtered.id : null

  // Countries find for id

  const filteredCountry = country.find(obj => {
    return obj?.name === inputCountry;
  });
  const IdCountry = filteredCountry ? filteredCountry?.id : null
  console.log(IdCountry)

  const click = (e) => {
    setLoadingSubmit(true);
    if (!numChecked) {
      Swal.fire(
        'Please fill in all fields',
        '',
        'info'
      )
      setValidFiles(false)
      setLoadingSubmit(false);

    } else {
      setValidFiles(true)
    e.preventDefault();
    const ss = new FormData();
    ss.append("img", img);
    const data = {
      first_name: firstName,
      email: email,
      nam_youth_email: namYouthEmail,
      password: password,
      username: userName,
      password_confirmation: confirmPassword,
      last_name: lastName,
      nationality: nationality,
      phone_number: phone,
      gender_id: gender,
      country: IdCountry,
      postal_code: postalCode,
      city: city,
      national_chapter: chapterId,
      date_of_birth: `${value.$y}-${value.$M + 1}-${value.$D}`,
      avatar: image,
      fb: facebookLink,
      ins: instagramLink,
      tw: twitterLink,
      linkedin:linkedinLink
    };
    dispatch(register(data))
      .then((res) => {
        // console.log(res.payload.response.status);
        if(res.payload.user){
          Swal.fire(
            'A message has been sent to your email',
            'Check your email',
            'success'
          ).then(() => {
            navigate('/')
       })
        }        
      })
      .catch((err) => {
        setSuccessful(false);
        setAvatarvalid(messageAvatar);
        
        Swal.fire({
          icon: 'error',
          // title: 'Oops...',
          text: 'Please check the inputs again',
          // footer: '<a href="">Why do I have this issue?</a>'
        })
      })
      .finally(() => {
        setLoadingSubmit(false);

      })
    }

  };


  useEffect(() => {
    dispatch(getCountries()).then(res => {
      setCountry(res?.payload?.countries?.data?.countries)
    })
  }, [dispatch]);


  return (
    <div className="px-[20px] lg:px-[50px] md:px-[30px] sm:px-[20px]">
      <div className="block md:flex">
        <div className="w-[100%] md:w-[30%]">
          {/* <input type="file" name="image" onChange={handleFileCheck} /><br/> */}
          {/* <span className="text-[red]">{avatarValid}</span> */}
          <h1 className="font-bold text-[24px] pb-[20px]">Profile</h1>
          <TextInput
            iplaceholder="Enter your username"
            ititle="Username"
            iname="username"
            value={userName}
            handle={setUserName}
          />
          <span className="text-[red]">{messageUsername}</span>
          <TextInput
            iplaceholder="Enter your email"
            ititle="Email Address"
            iname="email"
            value={email}
            handle={setEmail}
          />
          <span className="text-[red]">{messageEmail}</span>
          <TextInput
            iplaceholder="Enter your email"
            ititle="NAM Youth Email Address"
            iname="namemail"
            handle={setNamYouthEmail}
          />
          <span className="text-[red]">{messageNamYouthEmail}</span>
          <TextInput
            iplaceholder="Enter your name"
            ititle="First Name"
            iname="firstname"
            handle={setFirstName}
          />
          <span className="text-[red]">{messageFirstName}</span>
          <TextInput
            iplaceholder="Enter your surname"
            ititle="Last Name"
            iname="lastname"
            handle={setLastName}
          />
          <span className="text-[red]">{messageLastName}</span>
          <div className="w-[100%]">
            <h4 className="mb-[15px] font-bold text-[15px] mt-[17px]">Date of Birth</h4>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={['DatePicker']}>
                <DatePicker
                  value={value}
                  onChange={(newValue) => setValue(newValue)}
                  // minDate={startOfQ12022}
                  maxDate={endOfQ12022}
                />
              </DemoContainer>
            </LocalizationProvider>
          </div>
          <span className="text-[red]">{messageDateOfBirth}</span>
          <TextInput
            iplaceholder="Enter your nationality"
            ititle="Nationality"
            iname="nationality"
            handle={setNationality}
          />
          <span className="text-[red]">{messageNationality}</span>
          <TextInput
            iplaceholder="Enter your number"
            ititle="Phone Number"
            iname="pnumber"
            handle={setPhone}
          />
          <span className="text-[red]">{messagePhoneNumber}</span>
          <div>
            <h4 className="mb-[15px] font-bold text-[15px]">Gender</h4>
            <div className="flex gap-5">
              <input
                type="radio"
                value="0"
                name="gender"
                onChange={(e) => setGender(e.target.value)}
                className="cursor-pointer"
                checked={gender === "0"}
              />{" "}
              Male
              <input
                type="radio"
                value="1"
                name="gender"
                onChange={(e) => setGender(e.target.value)}
                className="cursor-pointer"
                checked={gender === "1"}
              />{" "}
              Female
              <input
                type="radio"
                value="2"
                name="gender"
                onChange={(e) => setGender(e.target.value)}
                className="cursor-pointer"
                checked={gender === "2"}
              />{" "}
              Other
            </div>
            <span className="text-[red]">{messageGenderID}</span>
          </div>
        </div>
        <div className="ml-0 w-[100%] md:ml-[147px] md:w-[30%]">
          <div>
            <h1 className="font-bold text-[24px] pb-[20px]">Address</h1>
            <Autocomplete
              id="controllable-states-demo"
              options={country?.map(country => country?.name)}
              inputValue={inputCountry}
              onInputChange={(event, newInputValue) => {
                setInputCountry(newInputValue);
              }}
              sx={{ width: 300 }}
              renderInput={(params) => <TextField {...params} />}
            />
            <span className="text-[red]">{messageCountry}</span>
            <TextInput
              iplaceholder="Enter your postal code"
              ititle="Postal code"
              iname="postalcode"
              handle={setPostalCode}
            />
            <span className="text-[red]">{messagePostalCode}</span>
            <TextInput
              iplaceholder="Enter your city"
              ititle="City"
              iname="city"
              handle={setCity}
            />
            <span className="text-[red]">{messageCity}</span>
          </div>
          <div className="pt-[30px]">
            <h1 className="font-bold text-[24px] pb-[20px]">
              National Chapter
            </h1>
            <div className="w-[100%]">
              <Autocomplete
                id="controllable-states-demo"
                options={chaptersMembers?.map(chap => chap?.name)}
                inputValue={inputValue}
                onInputChange={(event, newInputValue) => {
                  setInputValue(newInputValue);
                }}
                sx={{ width: 300 }}
                renderInput={(params) => <TextField {...params} />}
              />
              <span className="text-[red]">{messageNationalChapter}</span>
            </div>
            <span className="text-[red]">{countryValid}</span>
          </div>
          <div className="pt-[30px]">
            <h1 className="font-bold text-[24px] pb-[20px]">Set Password</h1>
            <TextInput
              iplaceholder="Enter New Password"
              ititle="Password"
              iname="newpsw"
              handle={setPassword}
              type="password"
            />
            <span className="text-[red]">{messagePassword}</span>
            <TextInput
              iplaceholder="Enter Confirm Password"
              ititle="Confirm Password"
              iname="repsw"
              handle={setConfirmPassword}
              type="password"
            />
            <span className="text-[red]">{messagePassword}</span>
          </div>
        </div>
      </div>
      <hr className="my-[150px]" />
      <div>
        <h1 className="font-bold text-[24px] pb-[30px]">
          Social Media Information
        </h1>
        <div className="block md:flex">
          <div className="w-[100%] md:w-[30%]">
            <TextInput
              iplaceholder="Enter Facebook Link"
              ititle="Facebook Profile"
              iname="fblink"
              handle={setFacebookLink}
            />
            <span className="text-[red]">{messagefb}</span>
            <TextInput
              iplaceholder="Enter Twitter Link"
              ititle="Twitter Profile"
              iname="twitlink"
              handle={setTwitterLink}
            />
            <span className="text-[red]">{messageins}</span>
          </div>
          <div className="w-[100%] md:w-[30%] ml-0 md:ml-[147px]">
            <TextInput
              iplaceholder="Enter LinkedIn Link"
              ititle="Linkedin Profile"
              iname="lelink"
              handle={setLinkedinLink}
            />
            <span className="text-[red]">{messagelinkedin}</span>
            <TextInput
              iplaceholder="Enter Instagram Link"
              ititle="Instagram Profile"
              iname="instalink"
              handle={setInstagramLink}
            />
            <span className="text-[red]">{messagetw}</span>
          </div>
        </div>
      </div>
      <hr className="my-[150px]" />
      <div className="pb-[170px]">
        <h1 className="font-bold text-[24px] pb-[30px]">Your privacy data</h1>
        <div className="lg:flex md:flex ">
          <ul>
            <li className="pb-[20px]">
            <input id="checkbox1" type="checkbox" className={`${validFiles ? '' :"border-[red]"} mr-2`} onChange={handleCheck} />
            <label htmlFor="checkbox1" className="pl-[13px] text-[16px] font-bold cursor-pointer">I accept the ESN Accounts Terms and Conditions</label>
            </li>
            <li className="pb-[20px]">
              <input id="checkbox2" type="checkbox" name="" className={`${validFiles ? '' :"border-[red]"}`}  onChange={handleCheck} />
              <label htmlFor="checkbox2" className="pl-[13px] text-[16px] font-bold cursor-pointer">I accept the ESN Accounts Terms and Conditions</label>

            </li>
            <li className="pb-[20px]">
              <input type="checkbox" name="" id="checkbox3" className={`${validFiles ? '' :"border-[red]"}`} onChange={handleCheck} />
              <label htmlFor="checkbox3" className="pl-[13px] text-[16px] font-bold cursor-pointer">I accept the ESN Accounts Terms and Conditions</label>

            </li>
            <li className="pb-[20px]">
              <input type="checkbox" name="" id="checkbox4" className={`${validFiles ? '' :"border-[red]"}`} onChange={handleCheck} />
              <label htmlFor="checkbox4" className="pl-[13px] text-[16px] font-bold cursor-pointer">I accept the ESN Accounts Terms and Conditions</label>
            </li>
          </ul>
        </div>
        <span className={`${validFiles ? "hidden" : "block"} text-[red]`}>Please fill in all fields</span>
      </div>
      <div className="flex justify-center pb-[220px]">
        <BecomeButton
          func={click}
          textColor="white"
          textSize="18px"
          text={loadingSubmit ? "Loading..." : "Register"}
          bgColor="#202021"
          paddingX="72px"
          paddingY="22px"
        />
      </div>
    </div>
  );
};

export default Register;
