'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TextField, 
  Button, 
  IconButton, 
  List, 
  ListItem, 
  ListItemText,
  Paper,
  Typography,
  Box
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { Participant } from '@/types';
import { generateId } from '@/lib/utils';
import styles from './ParticipantInput.module.css';

interface ParticipantInputProps {
  participants: Participant[];
  onParticipantsChange: (participants: Participant[]) => void;
  title: string;
  addLabel: string;
  placeholder: string;
  removeLabel: string;
  disabled?: boolean;
}

export default function ParticipantInput({
  participants,
  onParticipantsChange,
  title,
  addLabel,
  placeholder,
  removeLabel,
  disabled = false,
}: ParticipantInputProps) {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim()) {
      const newParticipant: Participant = {
        id: generateId(),
        name: inputValue.trim(),
      };
      onParticipantsChange([...participants, newParticipant]);
      setInputValue('');
    }
  };

  const handleRemove = (id: string) => {
    onParticipantsChange(participants.filter(p => p.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <Paper className={styles.container} elevation={0}>
      <Typography variant="h6" className={styles.title}>
        {title}
      </Typography>
      
      <Box className={styles.inputRow}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className={styles.input}
          size="small"
          disabled={disabled}
        />
        <Button
          variant="contained"
          onClick={handleAdd}
          startIcon={<AddIcon />}
          className={styles.addButton}
          disabled={disabled}
        >
          {addLabel}
        </Button>
      </Box>

      <List className={styles.list}>
        <AnimatePresence>
          {participants.map((participant, index) => (
            <motion.div
              key={participant.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <ListItem
                className={styles.listItem}
                secondaryAction={
                  <IconButton
                    edge="end"
                    aria-label={removeLabel}
                    onClick={() => handleRemove(participant.id)}
                    size="small"
                    disabled={disabled}
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={`${index + 1}. ${participant.name}`}
                />
              </ListItem>
            </motion.div>
          ))}
        </AnimatePresence>
      </List>
    </Paper>
  );
}
