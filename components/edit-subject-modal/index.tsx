"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Subject } from "@/types";

interface SubjectEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  subject: Subject;
  onConfirm: (code: string, updatedData: { label: string; description: string }) => void;
}

export const SubjectEditModal = ({ isOpen, onClose, subject, onConfirm }: SubjectEditModalProps) => {
  const [label, setLabel] = useState<string>(subject.label);
  const [description, setDescription] = useState<string>(subject.description || '');

  const handleConfirm = () => {
    if (subject.code) {
      console.log('label:', label, ', description:', description);
      onConfirm(subject.code, { label, description });
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Thay đổi môn học</DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-muted-foreground">ID Dòng:</span>
            <span className="text-sm">{subject?.code}</span>
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="name">Tên môn học</Label>
            <Input 
              id="label" 
              value={label} 
              onChange={(e) => setLabel(e.target.value)} 
            />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="desc">Mô tả</Label>
            <Input 
              id="description" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Huỷ</Button>
          <Button onClick={handleConfirm}>Chấp nhận</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};