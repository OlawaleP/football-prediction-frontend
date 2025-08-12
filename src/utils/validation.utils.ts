export const validateDate = (dateString: string): { isValid: boolean; error?: string } => {
  if (!dateString) {
    return { isValid: false, error: 'Date is required' };
  }

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateString)) {
    return { isValid: false, error: 'Date must be in YYYY-MM-DD format' };
  }

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return { isValid: false, error: 'Invalid date' };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (date < today) {
    return { isValid: false, error: 'Date cannot be in the past' };
  }

  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  
  if (date > maxDate) {
    return { isValid: false, error: 'Date cannot be more than 30 days in the future' };
  }

  return { isValid: true };
};

export const validateSearchTerm = (term: string): boolean => {
  return term.length >= 2 && term.length <= 50;
};