import { useEffect, useState, useRef } from "react";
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

export const BitrixForm = ({ isVisible, onClose }: BitrixFormProps) => {
  const formRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isVisible && !isLoaded) {
      const script = document.createElement("script");
      script.src = "https://cdn-ru.bitrix24.by/b32826998/crm/form/loader_3.js";
      script.dataset.b24Form = "inline/3/vcalkc";
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        setIsLoaded(true);
        setTimeout(() => {
          window.b24form?.forms?.[0]?.open?.();
        }, 100);
      };
    }
  }, [isVisible, isLoaded]);

  useEffect(() => {
    if (!isVisible) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        formRef.current &&
        !formRef.current.contains(event.target as Node) &&
        overlayRef.current &&
        overlayRef.current.contains(event.target as Node)
      ) {
        closeForm();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isVisible]);

  const closeForm = () => {
    window.b24form?.forms?.[0]?.close?.(); // Закрываем форму
    onClose(); // Скрываем контейнер
  };

  if (!isVisible) return null;

  return (
    <div ref={overlayRef} className="overlay">
      <div ref={formRef} className="bitrix-form-container"></div>
    </div>
  );
};
