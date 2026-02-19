import { useEffect } from 'react';

const useRecaptcha = (siteKey) => {
    useEffect(() => {
        const existingScript = document.getElementById('recaptcha-script');
        if (!existingScript) {
            const script = document.createElement('script');
            script.id = 'recaptcha-script';
            script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
            script.async = true;
            script.defer = true;
            document.body.appendChild(script);
        }
    }, [siteKey]);
};

export default useRecaptcha;
