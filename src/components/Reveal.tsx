import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';

type RevealProps = HTMLAttributes<HTMLDivElement> & { children: ReactNode };

export function Reveal({ children, className = '', ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} {...props} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>;
}
