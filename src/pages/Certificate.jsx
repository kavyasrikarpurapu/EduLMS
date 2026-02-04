import { useParams } from "react-router-dom";
import { getCertificates } from "../utils/certificate";
import logo from "../assets/logo.png";
import bg from "../assets/certificate-bg.png";
export default function Certificate() {
  const { id } = useParams();
  const certs = getCertificates();
  const cert = certs[id];
  if (!cert) return <h2>Certificate not found</h2>;
  return (
    <div
      className="certificate"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <img src={logo} alt="Logo" className="cert-logo" />

      <h1>Certificate of Completion</h1>

      <p>This is to certify that</p>

      <h2 className="student-name">{cert.studentName}</h2>

      <p>has successfully completed the course</p>

      <h3 className="course-title">{cert.courseTitle}</h3>

      <p className="date">Date: {cert.date}</p>

      <div className="signature">
        <span>Authorized Signature</span>
        <div className="line"></div>
      </div>

      <button className="btn no-print" onClick={() => window.print()}>
        Download Certificate (PDF)
      </button>
    </div>
  );
}
