// "use client";
// import { fetchFormFields, submitFormData } from "@/lib/fetchHomeFormData";
// import { fetchPageData } from "@/lib/fetchHomePageData";
// import { log } from "console";
// import { useEffect, useState } from "react";

// interface FormData {
//   [key: string]: string;
// }

// interface FormErrors {
//   [key: string]: boolean;
// }

// interface ErrorMessages {
//   [key: string]: string;
// }

// interface Subsection {
//   title: string;
//   description: string;
// }

// interface FormField {
//   name: string;
//   label: string;
//   type: string;
//   required: boolean;
//   placeholder?: string | null;
//   options?: any;
// }

// export default function Contact() {
//   const [sectionTitle, setSectionTitle] = useState<string>("");
//   const [locations, setLocations] = useState<Subsection[]>([]);
//   const [formFields, setFormFields] = useState<FormField[]>([]);
//   const [formTitle, setFormTitle] = useState<string>("");
//   const [formData, setFormData] = useState<FormData>({});
//   const [errors, setErrors] = useState<FormErrors>({});
//   const [errorMessages, setErrorMessages] = useState<ErrorMessages>({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState<{
//     success?: boolean;
//     message?: string;
//   }>({});

//   // Initialize form data when fields are loaded
//   useEffect(() => {
//     if (formFields.length > 0) {
//       const initialData: FormData = {};
//       const initialErrors: FormErrors = {};
//       const initialErrorMessages: ErrorMessages = {};

//       formFields.forEach((field) => {
//         initialData[field.name] = "";
//         if (field.required) {
//           initialErrors[field.name] = false;
//           initialErrorMessages[field.name] = "";
//         }
//       });

//       setFormData(initialData);
//       setErrors(initialErrors);
//       setErrorMessages(initialErrorMessages);
//     }
//   }, [formFields]);

//   const validateField = (fieldName: string, value: string) => {
//     const field = formFields.find((f) => f.name === fieldName);
//     if (!field) return true;

//     let isValid = true;
//     let errorMessage = "";

//     if (field.required && !value.trim()) {
//       isValid = false;
//       errorMessage = `${field.label} is required`;
//     } else if (field.type === "email" && value.trim()) {
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
//       if (!emailRegex.test(value)) {
//         isValid = false;
//         errorMessage = `Please enter a valid email address`;
//       }
//     } else if (field.type === "tel" && value.trim()) {
//       const mobileRegex = /^(\+\d{1,3}[- ]?)?\d{10}$/;
//       if (!mobileRegex.test(value)) {
//         isValid = false;
//         errorMessage = `Please enter a valid mobile number`;
//       }
//     }

//     setErrorMessages((prev) => ({ ...prev, [fieldName]: errorMessage }));
//     setErrors((prev) => ({ ...prev, [fieldName]: !isValid }));
//     return isValid;
//   };

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     validateField(name, value);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setSubmitStatus({});

//     let isFormValid = true;
//     formFields.forEach((field) => {
//       if (field.required) {
//         const isValid = validateField(field.name, formData[field.name] || "");
//         if (!isValid) isFormValid = false;
//       }
//     });

//     if (!isFormValid) return;

//     setIsSubmitting(true);
//     try {
//       const response = await submitFormData(
//         { host: window.location.host },
//         "8a4c3b70-9448-41c7-a9d5-89be53d36a7d",
//         formData
//       );

//       if (response.success) {
//         setSubmitStatus({
//           success: true,
//           message: "Thank you for your message. We will get back to you soon!",
//         });
//         const resetData: FormData = {};
//         formFields.forEach((field) => {
//           resetData[field.name] = "";
//         });
//         setFormData(resetData);
//       } else {
//         setSubmitStatus({
//           success: false,
//           message: response.message || "Submission failed. Please try again.",
//         });
//       }
//     } catch (error: any) {
//       setSubmitStatus({
//         success: false,
//         message: error.message || "An error occurred. Please try again.",
//       });
//     } finally {
//       setIsSubmitting(false);
//       setTimeout(() => {
//         setSubmitStatus({});
//       }, 3000);
//     }
//   };

//   const fetchContactDetails = async () => {
//     try {
//       const result = await fetchPageData(
//         {},
//         "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
//       );
//       const section = result?.pageItemdataWithSubsection?.find(
//         (item: any) => item.id === 53
//       );
//       if (section) {
//         setSectionTitle(section.title);
//         // Reverse order to show descending
//         setLocations((section.subsections || []).slice().reverse());
//       }
//     } catch (error) {
//       console.error("Error fetching contact details:", error);
//     }
//   };

//   useEffect(() => {
//     fetchContactDetails();
//   }, []);

//   useEffect(() => {
//     const getFields = async () => {
//       try {
//         const res = await fetchFormFields(
//           {},
//           "8a4c3b70-9448-41c7-a9d5-89be53d36a7d"
//         );
//         if (res?.success) {
//           setFormFields(res.fields || []);
//           setFormTitle(res.form?.title || "Send Us A Message");
//         }
//       } catch (err) {
//         console.error("Error fetching form fields:", err);
//       }
//     };
//     getFields();
//   }, []);

//   const renderFormField = (field: FormField) => {
//     // console.log("Field:***********************************YYYYYYYYYYY", field);
//     const isTextArea = field.type === "textarea";
//     const isHalfLength = ["mobile_number", "email_address"].includes(
//       field.name
//     );

//     return (
//       <div
//         className={`Item ${isTextArea ? "Full-Length" : ""}`}
//         key={field.name}>
//         <p>
//           {field.label}
//           {field.required && <span className="Asterisk">*</span>}
//         </p>

//         {isTextArea ? (
//           <textarea
//             className="Full-Length"
//             cols={55}
//             rows={4}
//             name={field.name}
//             value={formData[field.name] || ""}
//             onChange={handleInputChange}
//             placeholder={field.placeholder || ""}
//             disabled={isSubmitting}
//           />
//         ) : (
//           <input
//             className={isHalfLength ? "Half-Length" : "Full-Length"}
//             type={field.type === "tel" ? "tel" : field.type}
//             name={field.name}
//             value={formData[field.name] || ""}
//             onChange={handleInputChange}
//             placeholder={field.placeholder || ""}
//             disabled={isSubmitting}
//           />
//         )}

//         {errors[field.name] && (
//           <span style={{ color: "red", display: "block" }}>
//             {errorMessages[field.name]}
//           </span>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="Contact" id="Contact">
//       <div className="Contact-Details-Container">
//         <p className="Title">{sectionTitle}</p>
//         <div className="Contact-Details">
//           <div className="Title-text">
//             {locations.map((loc, index) => (
//               <div key={index} style={{ marginBottom: "15px" }}>
//                 <b>{loc.title}</b>
//                 <div dangerouslySetInnerHTML={{ __html: loc.description }} />
//                 <br />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <form className="Contact-Form" onSubmit={handleSubmit}>
//         <p className="Title">{formTitle}</p>

//         {submitStatus.message && (
//           <div
//             style={{
//               color: submitStatus.success ? "green" : "red",
//               marginBottom: "15px",
//             }}>
//             {submitStatus.message}
//           </div>
//         )}

//         {formFields.filter((f) => f.name === "your_name").map(renderFormField)}

//         <div className="Dual-Container">
//           {formFields
//             .filter((f) => ["mobile_number", "email_address"].includes(f.name))
//             .map(renderFormField)}
//         </div>

//         {formFields
//           .filter((f) => f.name === "company_name")
//           .map(renderFormField)}

//         {formFields.filter((f) => f.name === "message").map(renderFormField)}

//         <button type="submit" className="Button" disabled={isSubmitting}>
//           {isSubmitting ? "SUBMITTING..." : "SUBMIT"}
//         </button>
//       </form>
//     </div>
//   );
// }

// components/ContactPresentation.tsx (Client Component)
"use client";

import { submitFormData } from "@/lib/fetchHomeFormData";
import { useState, useEffect } from "react";

interface FormData {
  [key: string]: string;
}

interface FormErrors {
  [key: string]: boolean;
}

interface ErrorMessages {
  [key: string]: string;
}

interface Subsection {
  title: string;
  description: string;
}

interface FormField {
  name: string;
  label: string;
  type: string;
  required: boolean;
  placeholder?: string | null;
  options?: any;
}

interface ContactPresentationProps {
  sectionTitle: string;
  locations: Subsection[];
  formFields: FormField[];
  formTitle: string;
}

export default function Contact({
  sectionTitle,
  locations,
  formFields,
  formTitle,
}: ContactPresentationProps) {
  const [formData, setFormData] = useState<FormData>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [errorMessages, setErrorMessages] = useState<ErrorMessages>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    success?: boolean;
    message?: string;
  }>({});

  // Initialize form data when fields are loaded
  useEffect(() => {
    if (formFields.length > 0) {
      const initialData: FormData = {};
      const initialErrors: FormErrors = {};
      const initialErrorMessages: ErrorMessages = {};

      formFields.forEach((field) => {
        initialData[field.name] = "";
        if (field.required) {
          initialErrors[field.name] = false;
          initialErrorMessages[field.name] = "";
        }
      });

      setFormData(initialData);
      setErrors(initialErrors);
      setErrorMessages(initialErrorMessages);
    }
  }, [formFields]);

  const validateField = (fieldName: string, value: string) => {
    const field = formFields.find((f) => f.name === fieldName);
    if (!field) return true;

    let isValid = true;
    let errorMessage = "";

    if (field.required && !value.trim()) {
      isValid = false;
      errorMessage = `${field.label} is required`;
    } else if (field.type === "email" && value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = `Please enter a valid email address`;
      }
    } else if (field.type === "tel" && value.trim()) {
      const mobileRegex = /^(\+\d{1,3}[- ]?)?\d{10}$/;
      if (!mobileRegex.test(value)) {
        isValid = false;
        errorMessage = `Please enter a valid mobile number`;
      }
    }

    setErrorMessages((prev) => ({ ...prev, [fieldName]: errorMessage }));
    setErrors((prev) => ({ ...prev, [fieldName]: !isValid }));
    return isValid;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "tel" ? value.replace(/[^0-9]/g, "") : value,
    }));
    validateField(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus({});

    let isFormValid = true;
    formFields.forEach((field) => {
      if (field.required) {
        const isValid = validateField(field.name, formData[field.name] || "");
        if (!isValid) isFormValid = false;
      }
    });

    if (!isFormValid) return;

    setIsSubmitting(true);
    try {
      const response = await submitFormData(
        { host: window.location.host },
        "8a4c3b70-9448-41c7-a9d5-89be53d36a7d",
        formData
      );

      if (response.success) {
        setSubmitStatus({
          success: true,
          message: "Thank you for your message. We will get back to you soon!",
        });
        const resetData: FormData = {};
        formFields.forEach((field) => {
          resetData[field.name] = "";
        });
        setFormData(resetData);
      } else {
        setSubmitStatus({
          success: false,
          message: response.message || "Submission failed. Please try again.",
        });
      }
    } catch (error: any) {
      setSubmitStatus({
        success: false,
        message: error.message || "An error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitStatus({});
      }, 3000);
    }
  };

  const renderFormField = (field: FormField) => {
    const isTextArea = field.type === "textarea";
    const isHalfLength = ["mobile_number", "email_address"].includes(
      field.name
    );

    return (
      <div
        className={`Item ${isTextArea ? "Full-Length" : ""}`}
        key={field.name}>
        <p>
          {field.label}
          {field.required && <span className="Asterisk">*</span>}
        </p>

        {isTextArea ? (
          <textarea
            className="Full-Length"
            cols={55}
            rows={4}
            name={field.name}
            value={formData[field.name] || ""}
            onChange={handleInputChange}
            placeholder={field.placeholder || ""}
            disabled={isSubmitting}
          />
        ) : (
          <input
            className={isHalfLength ? "Half-Length" : "Full-Length"}
            type={field.type === "tel" ? "tel" : field.type}
            name={field.name}
            value={formData[field.name] || ""}
            onChange={handleInputChange}
            placeholder={field.placeholder || ""}
            disabled={isSubmitting}
          />
        )}

        {errors[field.name] && (
          <span style={{ color: "red", display: "block" }}>
            {errorMessages[field.name]}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="Contact" id="Contact">
      <div className="Contact-Details-Container">
        <h2 className="Title">{sectionTitle}</h2>
        <div className="Contact-Details">
          <div className="Title-text">
            {locations.map((loc, index) => (
              <div key={index} style={{ marginBottom: "15px" }}>
                <b>{loc.title}</b>
                <div dangerouslySetInnerHTML={{ __html: loc.description }} />
                <br />
              </div>
            ))}
          </div>
        </div>
      </div>

      <form className="Contact-Form" onSubmit={handleSubmit}>
        <h2 className="Title">{formTitle}</h2>

        {submitStatus.message && (
          <div
            style={{
              color: submitStatus.success ? "green" : "red",
              marginBottom: "15px",
            }}>
            {submitStatus.message}
          </div>
        )}

        {formFields.filter((f) => f.name === "your_name").map(renderFormField)}

        <div className="Dual-Container">
          {formFields
            .filter((f) => ["mobile_number", "email_address"].includes(f.name))
            .map(renderFormField)}
        </div>

        {formFields
          .filter((f) => f.name === "company_name")
          .map(renderFormField)}

        {formFields.filter((f) => f.name === "message").map(renderFormField)}

        <button type="submit" className="Button" disabled={isSubmitting}>
          {isSubmitting ? "SUBMITTING..." : "SUBMIT"}
        </button>
      </form>
    </div>
  );
}
