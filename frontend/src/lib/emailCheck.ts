// Catches the typing mistakes that make sign-up emails bounce ("Address not found"), before we send anything.
// Only clear typos of well-known providers are flagged, so a real address is never blocked.
const DOMAIN_FIXES: Record<string, string> = {
    'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmil.com': 'gmail.com', 'gmaill.com': 'gmail.com',
    'gnail.com': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.om': 'gmail.com',
    'gmail.comm': 'gmail.com', 'gmail.vom': 'gmail.com', 'gamil.com': 'gmail.com', 'gmeil.com': 'gmail.com', 'gimail.com': 'gmail.com',
    'yahho.com': 'yahoo.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'yahoo.cm': 'yahoo.com', 'yahooo.com': 'yahoo.com',
    'hotmial.com': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hotmail.cm': 'hotmail.com',
    'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'outloo.com': 'outlook.com',
    'iclould.com': 'icloud.com', 'icloud.con': 'icloud.com', 'icoud.com': 'icloud.com',
};

/** A friendly message when the address is badly formed or has a clear typo, otherwise null. */
export function emailProblem(raw: string): string | null {
    const email = raw.trim().toLowerCase();
    const at = email.lastIndexOf('@');
    if (at < 1 || at === email.length - 1) return 'Please enter a valid email address, like name@gmail.com.';
    const local = email.slice(0, at);
    const domain = email.slice(at + 1);
    if (/\s/.test(email) || email.indexOf('@') !== at) return 'Please check your email. It has a space or an extra @.';
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain)) return 'Please check the part after the @. It should look like gmail.com.';
    if (domain.startsWith('.') || domain.endsWith('.')) return 'Please check the end of your email. It has an extra dot.';
    const fix = DOMAIN_FIXES[domain] || (domain.endsWith('.con') ? domain.slice(0, -1) + 'm' : '');
    if (fix) return `Did you mean ${local}@${fix}? Please correct your email so we can send you the confirmation link.`;
    return null;
}
