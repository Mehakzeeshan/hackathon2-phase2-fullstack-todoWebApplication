// src/components/todo/quick-add-bar.tsx
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { isValidTitle } from "@/lib/utils";

interface QuickAddBarProps {
  onAdd: (title: string) => void;
  placeholder?: string;
}

export function QuickAddBar({ onAdd, placeholder = "Add a new task..." }: QuickAddBarProps) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isValidTitle(inputValue)) {
      onAdd(inputValue);
      setInputValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <Input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        className="flex-1"
      />
      <Button type="submit">Add Task</Button>
    </form>
  );
}