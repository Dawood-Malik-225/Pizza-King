export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[\d\s\-\(\)\+]+$/;
  return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

export const validateReservation = (data) => {
  const errors = {};
  
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email';
  }
  
  if (!validatePhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }
  
  if (!data.date) {
    errors.date = 'Please select a date';
  }
  
  if (!data.time) {
    errors.time = 'Please select a time';
  }
  
  if (!data.guests || data.guests < 1 || data.guests > 20) {
    errors.guests = 'Guests must be between 1 and 20';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateContact = (data) => {
  const errors = {};
  
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email';
  }
  
  if (!data.subject || data.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters';
  }
  
  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};