import { useEffect, useRef } from "react";
import "./Bitrix.form.css";

declare global {
  interface Window {
    b24form?: {
      forms?: { open?: () => void; close?: () => void }[];
    };
  }
}

interface BitrixFormProps {
  isVisible: boolean;
  onClose: () => void;
}

export const BitrixForm = ({ isVisible }: BitrixFormProps) => {
  const formRef = useRef<HTMLDivElement | null>(null);
  const scriptAdded = useRef(false); 

  useEffect(() => {
    if (scriptAdded.current) return; 

    scriptAdded.current = true; 

    console.log("Добавляем Bitrix-скрипт...");

    const script = document.createElement("script");
    script.dataset.b24Form = "auto/3/vcalkc";
    script.dataset.skipMoving = "true";
    script.src = "https://cdn-ru.bitrix24.by/b32826998/crm/form/loader_3.js?" + (Date.now() / 180000 | 0);
    script.async = true;

    script.onload = () => {
      console.log("Bitrix загружен!");
    };

    document.head.appendChild(script); 
  }, []);

  useEffect(() => {
    if (!isVisible) {
      console.log("Закрываю форму Bitrix...");

      
      window.b24form?.forms?.[0]?.close?.();
      return;
    }

    console.log("Открываю форму Bitrix...");

    
    if (window.b24form?.forms?.[0]) {
      window.b24form.forms[0].open?.();
      return;
    }

    const interval = setInterval(() => {
      const form = document.querySelector(".b24-form");
      if (form) {
        console.log("Форма найдена, открываю...");
        formRef.current?.appendChild(form);
        window.b24form?.forms?.[0]?.open?.();
        clearInterval(interval);
      }
    }, 100);

    setTimeout(() => clearInterval(interval), 5000)

    return () => {
      console.log("Закрываю форму Bitrix...");
      window.b24form?.forms?.[0]?.close?.();
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div ref={formRef} className="bitrix-form-container" />
  );
};
