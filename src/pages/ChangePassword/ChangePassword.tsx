import React from "react";

// Components
const ChangePasswordForm = React.lazy(() => import("./ChangePasswordForm"));

const ChangePassword = () => {
  return (
    <div className="change-password-page account-common-details">
      <ChangePasswordForm />
    </div>
  );
};
export default ChangePassword;
