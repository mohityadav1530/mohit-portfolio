import { profile } from '../data/profile.js';
import useResume from '../hooks/useResume.js';

// Downloads the resume if the PDF exists in /public/resume; otherwise explains what to do.
export default function ResumeButton({ className = 'btn', icon = null, label = 'Download Resume', tabIndex }) {
  const available = useResume(profile.resumeUrl);

  if (available) {
    return (
      <a className={className} href={profile.resumeUrl} download={profile.resumeFileName} tabIndex={tabIndex}>
        {icon}
        {label}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      tabIndex={tabIndex}
      title="Add your resume PDF to public/resume/Mohit-Yadav-Resume.pdf to enable this button"
      onClick={() =>
        window.alert('Resume not added yet. Place your PDF at public/resume/Mohit-Yadav-Resume.pdf and rebuild.')
      }
    >
      {icon}
      {label}
    </button>
  );
}
