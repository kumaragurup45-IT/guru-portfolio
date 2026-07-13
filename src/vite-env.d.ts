/// <reference types="vite/client" />

interface EmailJS {
  init: (options: { publicKey: string }) => void;
  sendForm: (
    serviceId: string,
    templateId: string,
    form: HTMLFormElement | string,
  ) => Promise<{ status: number; text: string }>;
}

declare global {
  interface Window {
    emailjs: EmailJS;
  }

  const emailjs: EmailJS;
}
