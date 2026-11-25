import { faker } from '@faker-js/faker';

export const FakeDataFiller = () => {
  const handleFillData = () => {
    const inputs = document.querySelectorAll('input, textarea, select');
    
    inputs.forEach((element) => {
      const el = element as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
      
      // Skip hidden, disabled or read-only inputs
      const isReadOnly = (el as HTMLInputElement).readOnly || false;
      if (el.type === 'hidden' || el.disabled || isReadOnly) return;
      
      let newValue = '';
      
      const name = el.name.toLowerCase();
      const id = el.id.toLowerCase();
      const type = el.type.toLowerCase();

      if (type === 'email' || name.includes('email') || id.includes('email')) {
        newValue = faker.internet.email();
      } else if (type === 'password' || name.includes('password') || id.includes('password')) {
        newValue = faker.internet.password() + 'A1!'; // ensure complexity
      } else if (name.includes('first') || id.includes('first')) {
        newValue = faker.person.firstName();
      } else if (name.includes('last') || id.includes('last')) {
        newValue = faker.person.lastName();
      } else if (name.includes('name') || id.includes('name')) {
        newValue = faker.person.fullName();
      } else if (type === 'tel' || name.includes('phone') || id.includes('phone')) {
        newValue = faker.phone.number();
      } else if (type === 'number') {
        newValue = String(faker.number.int({ min: 1, max: 1000 }));
      } else if (el.tagName === 'TEXTAREA') {
        newValue = faker.lorem.paragraph();
      } else if (type === 'text') {
        newValue = faker.lorem.words(3);
      } else if (type === 'checkbox' || type === 'radio') {
        const inputEl = el as HTMLInputElement;
        inputEl.checked = faker.datatype.boolean();
        const event = new Event('change', { bubbles: true });
        el.dispatchEvent(event);
        return;
      }
      
      if (newValue) {
        // Set the value directly using native setter to bypass React's internal tracking
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
        const nativeTextareaValueSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set;
        
        if (el.tagName === 'INPUT' && nativeInputValueSetter) {
          nativeInputValueSetter.call(el, newValue);
        } else if (el.tagName === 'TEXTAREA' && nativeTextareaValueSetter) {
          nativeTextareaValueSetter.call(el, newValue);
        } else {
          el.value = newValue;
        }

        // Dispatch events so React knows the value changed
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  };

  // Only render in development mode (optional, but good practice)
  if (import.meta.env.PROD) {
    return null;
  }

  return (
    <button 
      onClick={handleFillData}
      title="Auto-fill form with realistic fake data"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 9999,
        background: 'linear-gradient(135deg, #FF00FF 0%, #8A2BE2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        padding: '12px 24px',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(255, 0, 255, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
        fontFamily: 'Inter, sans-serif',
        fontWeight: 600,
        fontSize: '12px',
        letterSpacing: '1px',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 0, 255, 0.6), inset 0 1px 0 rgba(255,255,255,0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 0, 255, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)';
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.transform = 'translateY(1px) scale(0.98)';
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
      }}
    >
      ✨ MAGIC FILL
    </button>
  );
};
