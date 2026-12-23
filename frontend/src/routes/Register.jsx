import React, { useState } from 'react';
import AdminRegister from '../pages/admin/AdminRegister';
import UserRegister from '../pages/user/UserRegister';

const Register = () => {
  const [activeComponent, setActiveComponent] = useState('UserRegister');

  const renderComponent = () => {
    switch (activeComponent) {
      case 'AdminRegister':
        return <AdminRegister />;
    case 'UserRegister':
        return <UserRegister />;
      default:
        return <AdminRegister />;
    }
  };

  return (
    <>
      <div className="d-flex flex-column min-h-screen align-items-center justify-content-center bg-white px-2 px-sm-3 py-4">

        <div
          className="card border-0 p-2 p-sm-4"
          style={{ maxWidth: '520px', width: '100%' }}
        >
          {/* Toggle Buttons */}
          <div className="btn-group w-100 gap-1 mb-4" role="group" aria-label="Register Toggle">
            
            <button
              className={`btn ${activeComponent === 'UserRegister' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setActiveComponent('UserRegister')}
            >
              User Register
            </button> 

            <button
              className={`btn ${activeComponent === 'AdminRegister' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setActiveComponent('AdminRegister')}
            >
              Admin Register
            </button>
          </div>

          {/* Render Form */}
          <div className="fade-in">
            {renderComponent()}
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
