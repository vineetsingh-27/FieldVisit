const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

export const validateEmail = (email: string): string => {
    const value = email.trim()
    if (!value) {
        return 'Enter your email';
    }
    if (!EMAIL_REGEX.test(value)) {
        return 'Enter valid email address'
    }
    return '';
}

export const validatePassword = (password: string): string =>{
    if (!password) {
        return 'Enter your password'
    }else if (password.length < MIN_PASSWORD_LENGTH) {
        return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
    }
    return ''
}