'use client';

import { TextField, Paper, Typography } from '@mui/material';
import styles from './PrizeInput.module.css';

interface PrizeInputProps {
  value: number;
  onChange: (value: number) => void;
  title: string;
  placeholder: string;
  disabled?: boolean;
}

export default function PrizeInput({
  value,
  onChange,
  title,
  placeholder,
  disabled = false,
}: PrizeInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseInt(e.target.value, 10);
    onChange(isNaN(num) ? 0 : num);
  };

  return (
    <Paper className={styles.container} elevation={0}>
      <Typography variant="h6" className={styles.title}>
        {title}
      </Typography>
      
      <TextField
        fullWidth
        type="number"
        variant="outlined"
        placeholder={placeholder}
        value={value || ''}
        onChange={handleChange}
        className={styles.input}
        inputProps={{ min: 0 }}
        disabled={disabled}
      />
    </Paper>
  );
}
