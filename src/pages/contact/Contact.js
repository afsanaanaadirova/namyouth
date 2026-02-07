import React,{useState,useEffect} from 'react'
import TextInput from '../../components/shared/input/TextInput'
import { TextareaAutosize } from '@mui/material'
import BecomeButton from '../../components/shared/button/BecomeButton'
import { Link } from 'react-router-dom'
import { FaFacebookF } from "react-icons/fa"
import { AiFillInstagram } from "react-icons/ai"
import { AiFillYoutube } from "react-icons/ai"
import { FaLinkedinIn } from "react-icons/fa"
import { FaTelegramPlane } from "react-icons/fa"
import { getContact } from "../../components/slices/auth";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {clearMessages} from "../../components/slices/message"
import Swal from 'sweetalert2'


const Contact = () => {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();
  const[contact, setContact] = useState("")

const navigate = useNavigate();
const { messageEmail, messageText, messageName, messageSurname,messageError } = useSelector(
  (state) => state.messages
);
useEffect(() => {
  if (name && surname && email && message) {
    dispatch(clearMessages());
  }
}, [dispatch,name,surname,email,message]);

const handleSubmit1 = async (e) => {
  e.preventDefault();
  const data = {
    name: name,
    surname: surname,
    email: email,
    message: message,
  };
  dispatch(getContact(data))
    .unwrap()
    .then((response) => {
      Swal.fire(
        'Message sent!',
        'success'
      ).then(() => {
        setName("")
        setSurname("")
        setEmail("")
        setMessage("")
        messageEmail("")
        })
    })
    .catch((error) => {
      console.log(error);
    });
};


  return (
    <div className='pt-[174px] px-[54px] max-[912px]:px-[26px]'>
        <div>
        <h4 className='text-[#202021] leading-[17px] text-[14px] max-[768px]:text-[14px]'>CONTACTS</h4>
        <h1 className='text-[#202021] leading-[83px] text-[69px] max-[768px]:leading-[42px] max-[768px]:text-[23px]'>Get in touch with us</h1>
        </div>
        <div className='flex justify-between pt-[118px] pb-[70px] max-[768px]:flex-col '>
          <div>
          <TextInput 
           iplaceholder="Name"
           value={name}
           bgClass={'bg-[#FFFFFF] border'}
           className="w-[652px] max-[768px]:w-[100%]"
           handle={setName}
           />
           <span className="text-[red] mt-[30px]">{messageName}</span>
         <TextInput
         iplaceholder="Surname"
         value={surname}
         bgClass={'bg-[#FFFFFF] border'}
         handle={setSurname}
         />
           <span className="text-[red] mt-[30px]">{messageSurname}</span>
         <TextInput 
           iplaceholder="Email"
           value={email}
           bgClass={'bg-[#FFFFFF] border'}
           handle={setEmail}
           />
           <span className="text-[red] mt-[30px]">{messageEmail}</span>
          </div>
         <div className='flex flex-col'>
            <textarea placeholder="Message" value={message} onChange={(e)=>setMessage(e.target.value)} className='w-[652px] h-[209px] border-[#E9E9E9] placeholder-[#202021] border p-[16px] max-[768px]:w-[100%] max-[768px]:mt-[15px] '/>
            <span className="text-[red] mt-[10px]">{messageText}</span>
          </div>
        </div>
        <div className='text-center'>
        <BecomeButton 
         func={handleSubmit1}
          bgcolor="#202021"
          txtsize="13px"
          textColor="white"
          text="send"
          bgColor="#202021"
          paddingX="71px"
          paddingY="22px"/>
        </div>
          <div className='flex justify-between pb-[194px] pt-[98px] max-[768px]:flex-col max-[768px]:gap-y-[32px]'>
            <div className='flex flex-col'>
                <span className='text-[#202021] leading-[12px] text-[10px] pb-[9px]'>Mobile</span>
                <span className='text-[#202021] leading-[17px] text-[14px]'>+123 456 789 234</span>
            </div>
            <div className='flex flex-col'>
                <span className='text-[#202021] leading-[12px] text-[10px] pb-[9px]'>Email</span>
                <span className='text-[#202021] leading-[17px] text-[14px]'>john.doe@mail.com</span>
            </div>
            <div className='flex flex-col'>
                <span className='text-[#202021] leading-[12px] text-[10px] pb-[9px]'>Address</span>
                <span className='text-[#202021] leading-[17px] text-[14px]'>Lorem Ipsum, lorem,lorem 24</span>
            </div>
            <div className='flex flex-col'>
                <span className='text-[#202021] leading-[12px] text-[10px] pb-[9px]'>Socials</span>
                <div className='flex text-[20px]'>
                  <Link to={"facebook"} className='mr-[17px]'><FaFacebookF /></Link>
                   <Link to={"instagram"} className='mr-[17px]'><AiFillInstagram /></Link>
                   <Link to={"youtube"} className='mr-[17px]'><AiFillYoutube /></Link>
                   <Link to={"linkedin"} className='mr-[17px]'><FaLinkedinIn /></Link>
                   <Link to={"telegram"}><FaTelegramPlane /></Link>
              </div>
            </div>
          </div>
          <div className='pb-[196px]'>
          <iframe  width="100%" height="447" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" id="gmap_canvas" src="https://maps.google.com/maps?width=1340&amp;height=447&amp;hl=en&amp;q=%20Baku+()&amp;t=&amp;z=12&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"></iframe><a href='https://maps-generator.com/'></a>
          </div>
    </div>
  )
}

export default Contact
