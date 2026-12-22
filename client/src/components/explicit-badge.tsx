import { Frame } from 'react95';

const ExplicitBadge = ({ className = '' }) => (
  <Frame variant="outside" title="Explicit" 
    className={`!static !inline-flex justify-center items-center size-4.5 text-[11px] font-bold cursor-default ${className}`}>E</Frame>
);

export default ExplicitBadge
