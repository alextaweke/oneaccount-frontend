import { Landmark, ShieldCheck } from 'lucide-react';
export function Brand() {
  return <div className="brand"><div className="brand-mark"><Landmark size={21}/></div><div><strong>OneAccount</strong><span>ONE IDENTITY. CONNECTED BANKING.</span></div><div className="brand-shield"><ShieldCheck size={19}/></div></div>;
}
