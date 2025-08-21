import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BackButtonProps {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showHomeIcon?: boolean;
}

export const BackButton: React.FC<BackButtonProps> = ({
  variant = 'outline',
  size = 'md',
  className = '',
  showHomeIcon = true,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBackToHome = () => {
    if (location.pathname === '/') {
      window.location.reload();
    } else {
      navigate('/');
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleBackToHome}
      className={`flex items-center gap-2 hover:shadow-md transition-all duration-200 text-white ${className}`}
    >
      <ArrowLeft className="w-4 h-4" />
      {showHomeIcon && <Home className="w-4 h-4" />}
      <span>Back to Home</span>
    </Button>
  );
};


