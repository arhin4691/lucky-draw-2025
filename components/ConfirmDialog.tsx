'use client';

import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button,
  DialogContentText 
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ConfirmDialog.module.css';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {open && (
        <Dialog
          open={open}
          onClose={onCancel}
          className={styles.dialog}
          PaperProps={{
            className: styles.paper,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <DialogTitle className={styles.title}>{title}</DialogTitle>
            <DialogContent>
              <DialogContentText className={styles.message}>
                {message}
              </DialogContentText>
            </DialogContent>
            <DialogActions className={styles.actions}>
              <Button 
                onClick={onCancel} 
                className={styles.cancelButton}
                variant="outlined"
              >
                {cancelLabel}
              </Button>
              <Button 
                onClick={onConfirm} 
                className={styles.confirmButton}
                variant="contained"
                autoFocus
              >
                {confirmLabel}
              </Button>
            </DialogActions>
          </motion.div>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
