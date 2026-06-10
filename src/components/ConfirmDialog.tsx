import React from 'react';
import { AlertOctagon } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  description,
  confirmLabel = 'Delete Everything',
  cancelLabel = 'Discard',
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background overlay */}
      <div 
        className="fixed inset-0 bg-gray-900/60 backdrop-blur-xs transition-opacity"
        onClick={onCancel}
      />

      {/* Dialog card */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all border border-gray-100">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
            <AlertOctagon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900 leading-tight mb-2">
              {title}
            </h3>
            <p className="text-xs leading-relaxed text-gray-500">
              {description}
            </p>
          </div>
        </div>

        {/* Modal Actions footer */}
        <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-4">
          <button
            type="button"
            className="btn-secondary-hover rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className="danger-btn-hover rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
            onClick={() => {
              onConfirm();
              onCancel();
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
