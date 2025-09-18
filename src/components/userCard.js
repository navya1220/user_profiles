import React, { useState } from "react";
import {
  FaRegHeart,
  FaRegEdit,
  FaHeart,  
  FaRegTrashAlt,
  FaRegEnvelope,
  FaGlobe,        
  FaPhoneAlt
} from "react-icons/fa";
import "./userCard.css";

function UserCard({ user, onEdit, onDelete }) {
  const [fav, setFav] = useState(false);
  const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=${user.username}&options[mood][]=happy`;

  return (
    <div className="user-card">
      <div className="user-avatar-container">
        <img className="avatar" src={avatarUrl} alt="avatar" />
      </div>
      <div className="user-detail">
        <div className="user-name">{user.name}</div>
        <div className="user-row">
          <FaRegEnvelope className="icon" />
          <span>{user.email}</span>
        </div>
        <div className="user-row">
          <FaPhoneAlt className="icon" />
          <span>{user.phone}</span>
        </div>
        <div className="user-row">
          <FaGlobe className="icon" />  
          <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
            {`http://${user.website}`}
          </a>
        </div>
      </div>
      <div className="user-actions">
       <button
          className="icon-btn1"
          onClick={() => setFav((f) => !f)}
          title="Favorite"
        >
          {fav ? <FaHeart color="red" /> : <FaRegHeart color="red" />}
        </button>


        <button className="icon-btn" onClick={onEdit} title="Edit">
          <FaRegEdit />
        </button>
        <button className="icon-btn" onClick={onDelete} title="Delete">
          <FaRegTrashAlt />
        </button>
      </div>
    </div>
  );
}

export default UserCard;
