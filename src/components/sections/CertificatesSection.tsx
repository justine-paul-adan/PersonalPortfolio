
import "./CertificatesSection.css";
import softwareCertificate from "../../assets/images/software-certificate.webp";

type Certificate = {
  id: number;
  title: string;
  category: string;
  issuer?: string;
  issueDate?: string;
  image?: string;
  credentialUrl?: string;
};

const certificates: Certificate[] = [
  {
    id: 1,
    title: "Software Development Certificate",
    category: "Software Development",
    // Add the exact title, issuer, and date from your certificate.
    issuer: "",
    issueDate: "",
    image: softwareCertificate,
    credentialUrl: "",
  },
  {
    id: 2,
    title: "SMAW NC I",
    category: "Additional Technical Qualifications",
    issuer: "",
    issueDate: "",
    image: "",
    credentialUrl: "",
  },
  {
    id: 3,
    title: "SMAW NC II",
    category: "Additional Technical Qualifications",
    issuer: "",
    issueDate: "",
    image: "",
    credentialUrl: "",
  },
  {
    id: 4,
    title: "2D Animation NC III",
    category: "Additional Technical Qualifications",
    issuer: "",
    issueDate: "",
    image: "",
    credentialUrl: "",
  },
];

function CertificateImage({
  image,
  title,
}: {
  image?: string;
  title: string;
}) {
  if (!image) {
    return (
      <div className="certificate-image-placeholder">
        <span className="certificate-placeholder-icon">✳</span>
        <span>CERTIFICATE PREVIEW</span>
      </div>
    );
  }

  return (
    <img
      className="certificate-image"
      src={image}
      alt={`${title} certificate`}
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  );
}

function CertificateCard({
  certificate,
}: {
  certificate: Certificate;
}) {
  return (
    <article className="certificate-card">
      <div className="certificate-preview">
        <CertificateImage
          image={certificate.image}
          title={certificate.title}
        />
      </div>

      <div className="certificate-content">
        <span className="certificate-label">
          {certificate.category}
        </span>

        <h3>{certificate.title}</h3>

        {(certificate.issuer || certificate.issueDate) && (
          <div className="certificate-details">
            {certificate.issuer && (
              <div>
                <span>ISSUED BY</span>
                <strong>{certificate.issuer}</strong>
              </div>
            )}

            {certificate.issueDate && (
              <div>
                <span>ISSUE DATE</span>
                <strong>{certificate.issueDate}</strong>
              </div>
            )}
          </div>
        )}

        {certificate.credentialUrl && (
          <a
            className="certificate-link"
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Credential <span>↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

function CertificatesSection() {
  const softwareCertificates = certificates.filter(
    (certificate) => certificate.category === "Software Development"
  );

  const additionalCertificates = certificates.filter(
    (certificate) =>
      certificate.category === "Additional Technical Qualifications"
  );

  return (
    <section className="certificates-section" id="certificates">
      <div className="container certificates-container">
        <div className="certificates-heading">
          <span className="certificates-eyebrow">
            <span /> MY ACHIEVEMENTS
          </span>

          <h2>
            Certifications & <span>Technical Training</span>
          </h2>

          <p>
            A collection of professional certifications and technical
            qualifications representing my continuous learning and
            development.
          </p>
        </div>

        <div className="certificate-category">
          <div className="certificate-category-heading">
            <div>
              <span className="certificate-category-number">01</span>
              <h3>Software Development</h3>
            </div>
            <span className="certificate-category-count">
              {softwareCertificates.length} Certificate
            </span>
          </div>

          <div className="certificates-grid certificates-grid-featured">
            {softwareCertificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
              />
            ))}
          </div>
        </div>

        <div className="certificate-category">
          <div className="certificate-category-heading">
            <div>
              <span className="certificate-category-number">02</span>
              <h3>Additional Technical Qualifications</h3>
            </div>
            <span className="certificate-category-count">
              {additionalCertificates.length} Qualifications
            </span>
          </div>

          <div className="certificates-grid">
            {additionalCertificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
              />
            ))}
          </div>
        </div>

        <div className="certificates-footer">
          <span className="certificates-footer-mark">✳</span>
          <p>Always learning. Always improving.</p>
        </div>
      </div>
    </section>
  );
}

export default CertificatesSection;
