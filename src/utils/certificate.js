const CERT_KEY = "lms_certificates";

export const getCertificates = () => {
  return JSON.parse(localStorage.getItem(CERT_KEY)) || {};
};

export const issueCertificate = (courseId, courseTitle, studentName) => {
  const certs = getCertificates();
  const verificationId = `EDU-${Date.now()}-${Math.floor(
    Math.random() * 1000,
  )}`;

  certs[courseId] = {
    courseTitle,
    studentName,
    date: new Date().toLocaleDateString(),
    verificationId,
  };

  localStorage.setItem(CERT_KEY, JSON.stringify(certs));
};

export const hasCertificate = (courseId) => {
  const certs = getCertificates();
  return !!certs[courseId];
};
