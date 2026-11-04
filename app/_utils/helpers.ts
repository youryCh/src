/**
 * Format phone string for href link.
 *
 * @param {string} phone Phone string.
 */
export const formatPhoneForHref = (phone: string = '') => phone.replace(/[^\d+]/g, '');
