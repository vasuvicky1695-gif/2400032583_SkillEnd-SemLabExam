import Image from 'next/image';

const StudentProfile = () => {
  // JSON object containing student details
  const student = {
    id: 1,
    name: 'Ashrith Kumar',
    rollNumber: '2400030404',
    department: 'Computer Science and Engineering',
    email: 'ashrith0501@example.com',
    phoneNumber: '+91-9876543210',
    profileImage: '/images/profile.jpg', // Path to profile image
    semester: 'Final Year',
    gpa: '8.5'
  };

  return (
    <div className="container">
      <div className="profile-card">
        {/* Profile Image */}
        <div className="image-container">
          <Image
            src={student.profileImage}
            alt={student.name}
            width={200}
            height={200}
            className="profile-image"
          />
        </div>

        {/* Student Details */}
        <div className="details-container">
          <h1 className="student-name">{student.name}</h1>
          <div className="detail-row">
            <span className="label">Roll Number:</span>
            <span className="value">{student.rollNumber}</span>
          </div>
          <div className="detail-row">
            <span className="label">Department:</span>
            <span className="value">{student.department}</span>
          </div>
          <div className="detail-row">
            <span className="label">Email:</span>
            <span className="value">{student.email}</span>
          </div>
          <div className="detail-row">
            <span className="label">Phone:</span>
            <span className="value">{student.phoneNumber}</span>
          </div>
          <div className="detail-row">
            <span className="label">Semester:</span>
            <span className="value">{student.semester}</span>
          </div>
          <div className="detail-row">
            <span className="label">GPA:</span>
            <span className="value">{student.gpa}</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .profile-card {
          background: white;
          border-radius: 15px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
          padding: 40px;
          max-width: 500px;
          width: 100%;
        }

        .image-container {
          display: flex;
          justify-content: center;
          margin-bottom: 30px;
        }

        .profile-image {
          border-radius: 50%;
          border: 4px solid #667eea;
          object-fit: cover;
        }

        .details-container {
          text-align: left;
        }

        .student-name {
          text-align: center;
          color: #333;
          font-size: 28px;
          margin-bottom: 25px;
          font-weight: 600;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid #eee;
        }

        .label {
          font-weight: 600;
          color: #555;
          font-size: 14px;
        }

        .value {
          color: #333;
          font-size: 14px;
          text-align: right;
          flex: 1;
          margin-left: 20px;
        }
      `}</style>
    </div>
  );
};

export default StudentProfile;
