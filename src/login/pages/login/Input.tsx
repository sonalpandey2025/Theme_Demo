import React from 'react';
import { Box, InputBase, type SxProps, type Theme } from '@mui/material';

interface InputProps {
  name: string;
  type?: string;
  placeholder?: string;
  icon?: React.ReactNode;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  borderColor?: string;
  textColor?: string;
  borderRadius?: string;
  styles?: SxProps<Theme>;
}

const Input: React.FC<InputProps> = ({
  name,
  type = 'text',
  placeholder,
  icon,
  value,
  onChange,
  borderColor = '#ccc',
  textColor = '#333',
  borderRadius = '0',
  styles = {},
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        marginBottom: '20px',
      }}
    >
      {icon && (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '10px',
            transform: 'translateY(-50%)',
            color: '#050505',
            fontSize: '16px',
          }}
        >
          {icon}
        </Box>
      )}

      <InputBase
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        fullWidth
        sx={{
          border: 'none',
          borderBottom: `1px solid ${borderColor}`,
          borderRadius: borderRadius,
          color: textColor,
          padding: icon ? '10px 10px 10px 36px' : '10px',
          backgroundColor: 'transparent',
          outline: 'none',
          fontSize: '14px',
          '&:focus': {
            borderBottom: '2px solid #007bff',
          },
          ...styles,
        }}
      />
    </Box>
  );
};

export default Input;
