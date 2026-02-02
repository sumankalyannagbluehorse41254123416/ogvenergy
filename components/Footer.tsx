// "use client"

// import type React from "react"
// import { useState } from "react"
// import Image from "next/image"

// export default function Footer() {
//   const [email, setEmail] = useState("")

//   const handleNewsletterSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     if (email) {
//       console.log("Newsletter subscription:", email)
//       alert("Thank you for subscribing to our newsletter!")
//       setEmail("")
//     }
//   }

//   return (
//     <footer>
//       <div className="Know-More">
//         <p>
//           Want To Know More About Us ?<span className="Highlight"> No Problem</span>
//         </p>
//         <form className="Contact-Form" onSubmit={handleNewsletterSubmit}>
//           <div className="Email">
//             <input
//               className="ID"
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <input className="Button" type="submit" value="SEND" />
//           </div>
//         </form>
//       </div>
//       <div className="Copyright">
//         <Image
//           src="https://www.ogvenergy.com/assets/images/common/Logo.png"
//           alt="Logo"
//           width={55}
//           height={55}
//           style={{ width: 'auto', height: '55px' }}
//         />
//         <a href="#">
//           © 2025 <span className="Highlight">OGV Energy</span>, All Rights Reserved.
//         </a>
//       </div>
//     </footer>
//   )
// }

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { fetchFormFields, submitFormData } from "@/lib/fetchFooterFromData";

interface FormField {
  name: string;
  label: string;
  type: string;
  required: boolean;
  placeholder?: string;
  options?: string[] | null;
}

interface FormMeta {
  id: number;
  title: string;
  description?: string;
  status: string;
  title_slug?: string;
}

export default function Footer() {
  const [formMeta, setFormMeta] = useState<FormMeta | null>(null);
  const [fields, setFields] = useState<FormField[]>([]);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  useEffect(() => {
    const loadFields = async () => {
      try {
        const data = await fetchFormFields(
          {},
          "1dc84e76-0781-4a17-9294-4865554f1cf9",
        );
        if (data.success) {
          if (data.form) setFormMeta(data.form);
          if (data.fields) {
            setFields(data.fields);
            const initial: Record<string, any> = {};
            data.fields.forEach((f: FormField) => {
              initial[f.name] = "";
            });
            setFormData(initial);
          }
        }
      } catch (err) {
        console.error("Error loading form fields:", err);
      }
    };
    loadFields();
  }, []);

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await submitFormData(
        {},
        "1dc84e76-0781-4a17-9294-4865554f1cf9",
        formData,
      );
      if (res.success) {
        alert("Thank you for subscribing!");
        const reset: Record<string, any> = {};
        fields.forEach((f) => (reset[f.name] = ""));
        setFormData(reset);
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch (err) {
      console.error("Form submit error:", err);
      alert(" Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
  return (
    <footer>
      {formMeta && (
        <div className="Know-More">
          <p>{formMeta.title}</p>

          <form className="Contact-Form" onSubmit={handleSubmit}>
            <div className="Email">
              {fields.map((field) => (
                <input
                  key={field.name}
                  type={field.type || "text"}
                  name={field.name}
                  value={formData[field.name] || ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                  className={field.type === "email" ? "ID" : ""}
                />
              ))}
              <input
                className="Button"
                type="submit"
                value={loading ? "SENDING..." : "SEND"}
                disabled={loading}
              />
            </div>
          </form>
        </div>
      )}

      <div className="Copyright">
        <Image
          src="/assets/logo.jpeg"
          alt="Logo"
          width={55}
          height={55}
          style={{ width: "auto", height: "55px" }}
        />
        <a href="#">
          © 2026 <span className="Highlight">OGV Energy</span>, All Rights
          Reserved.
        </a>
      </div>
    </footer>
  );
}
