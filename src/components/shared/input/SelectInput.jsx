import React, { useState, useEffect } from "react";
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { member } from "../../../components/slices/auth";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
export default function SelectLabels({className, selectValue, stitle}) {
    const [value, setValue] = React.useState("");
    const [allMembers, setAllMembers] = useState([]);
    const { user: currentUser } = useSelector((state) => state.auth);
    // if (currentUser) {
    //   console.log(currentUser);
    //   console.log(currentUser.roles);
    // } else {
    //   console.log("user not found");
    // }
    const dispatch = useDispatch();
    const handleChange = (event) => {
       setValue(event.target.value);
    };
  
  return (
    <div className={`${className}`}  >
      <h4 className="mb-[15px] font-bold text-[15px]">{stitle}</h4>
      <FormControl className="w-[228px] m-0 bg-[#F3F4F6]">
        <Select
          value={value}
          onChange={handleChange}
          displayEmpty
          inputProps={{ 'aria-label': 'Without label' }}
          className="select-input"
        >
          <MenuItem value="">
            <span>-Any -</span>
          </MenuItem>
          {/* {allMembers.map((x)=><MenuItem value={x}>x</MenuItem>)} */}
          {/* <MenuItem value={selectValue}>{selectValue}</MenuItem>*/}
          <MenuItem value="Youth Representative">Youth Representative</MenuItem> 
          <MenuItem value="National Board Member">National Board Member</MenuItem> 
          <MenuItem value="National Secretariat Member">National Secretariat Member</MenuItem> 
          <MenuItem value="Communication Manager">Communication Manager</MenuItem> 
          <MenuItem value="HR Manager">HR Manager</MenuItem> 
          <MenuItem value="Projects Manager">Projects Manager</MenuItem> 
          <MenuItem value="Events Manager">Events Manager</MenuItem> 
          <MenuItem value="Manager">Manager</MenuItem> 
          <MenuItem value="Webmaster">Webmaster</MenuItem> 
        </Select>
      </FormControl>
    </div>
  );
}
