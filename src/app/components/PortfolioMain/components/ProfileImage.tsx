import React from "react";
import Avatar from "@mui/material/Avatar";

export const ProfileImage = () => {
  const profileImage = "/profileImage.jpg";
  return (
    <Avatar
      alt="Profile Image"
      src={profileImage}
      sx={{
        width: 450,
        height: 450,
        border: "3px solid #6bb5a2",
        boxShadow: 2,
      }}
    />
  );
};
