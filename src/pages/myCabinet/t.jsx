import Follower from "../../components/shared/card/UserCard";
import React, { useState, useEffect } from "react";
import { member } from "../../components/slices/auth";
import { useDispatch } from "react-redux";

const MyCabinetUserSearch = () => {
  const [allMembers, setAllMembers] = useState([]);
  const dispatch = useDispatch();
  const [firstNameN, setFirstNameN] = useState("");
  const [lastNameN, setLastNameN] = useState("");

  const handleFileChangeEdit = (event) => {
    event.preventDefault();
    dispatch(member({ firstNameN, lastNameN }))
      .unwrap()
      .then((response) => {
        if (response) {
          setAllMembers(response);
          console.log(response)
        } else {
          console.log(response.error);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  
  return (
    <>
      <div className="px-[50px]">
      <input type="text" name="firstNameN" onChange={(e)=>setFirstNameN(e.target.value)} />
      <input type="text" name="lastNameN" onChange={(e)=>setLastNameN(e.target.value)} />
      <button onClick={handleFileChangeEdit}>Search</button>
      </div>
      <section className="pt-[199px]">
        <div className="grid gap-x-8 gap-y-4 grid-cols-4 px-[50px]">
          {allMembers.map((follower) => {
            return <Follower key={follower.id} {...follower} />;
          })}
        </div>
      </section>
    </>
  );
};

export default MyCabinetUserSearch;
