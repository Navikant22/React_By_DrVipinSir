import React from "react";

const Registration = () => {
  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          Registration Form
        </h2>

        <form>

          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" />
          </div>

          {/* Age */}
          <div className="mb-3">
            <label className="form-label">Age</label>
            <input type="number" className="form-control" />
          </div>

          {/* DOB */}
          <div className="mb-3">
            <label className="form-label">Date of Birth</label>
            <input type="date" className="form-control" />
          </div>

          {/* Gender */}
          <div className="mb-3">
            <label className="form-label d-block">Gender</label>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
              />
              <label className="form-check-label">Male</label>
            </div>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
              />
              <label className="form-check-label">Female</label>
            </div>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
              />
              <label className="form-check-label">Other</label>
            </div>
          </div>

          {/* Country */}
          <div className="mb-3">
            <label className="form-label">Country</label>

            <select className="form-select">
              <option>Select Country</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
              <option>Canada</option>
            </select>
          </div>

          {/* Skill */}
          <div className="mb-3">
            <label className="form-label d-block">Skill</label>

            <div className="form-check">
              <input className="form-check-input" type="checkbox" />
              <label className="form-check-label">Java</label>
            </div>

            <div className="form-check">
              <input className="form-check-input" type="checkbox" />
              <label className="form-check-label">JavaScript</label>
            </div>

            <div className="form-check">
              <input className="form-check-input" type="checkbox" />
              <label className="form-check-label">React</label>
            </div>
          </div>

          {/* Course */}
          <div className="mb-3">
            <label className="form-label">Select Course</label>

            <select className="form-select">
              <option>Select Course</option>
              <option>Java Full Stack</option>
              <option>MERN Stack</option>
              <option>Python Full Stack</option>
            </select>
          </div>

          {/* Address */}
          <div className="mb-3">
            <label className="form-label">Address</label>

            <textarea
              className="form-control"
              rows="3"
            ></textarea>
          </div>

          {/* Website */}
          <div className="mb-3">
            <label className="form-label">Website</label>
            <input type="url" className="form-control" />
          </div>

          {/* Preferred Time */}
          <div className="mb-3">
            <label className="form-label">Preferred Time</label>
            <input type="time" className="form-control" />
          </div>

          {/* Favourite Color */}
          <div className="mb-3">
            <label className="form-label">Favourite Color</label>
            <input type="color" className="form-control form-control-color" />
          </div>

          {/* Upload Photo */}
          <div className="mb-3">
            <label className="form-label">Upload Photo</label>
            <input type="file" className="form-control" />
          </div>

          {/* Terms */}
          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
            />

            <label className="form-check-label">
              I agree to the terms and conditions
            </label>
          </div>

          {/* Buttons */}
          <div className="text-center">

            <button
              type="submit"
              className="btn btn-primary me-2"
            >
              Register
            </button>

            <button
              type="reset"
              className="btn btn-secondary"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default Registration;