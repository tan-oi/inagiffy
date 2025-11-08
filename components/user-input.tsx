//input form using Shadcn UI

"use client";

import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { UserInputProps } from "@/lib/types";
import { Spinner } from "./ui/spinner";

export function UserInput({
  isLoading,
  buttonText,
  placeholder,
  onSubmit,
}: UserInputProps) {
  const [userInput, setUserInput] = useState({
    topic: "",
    level: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(userInput);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Input
          value={userInput.topic}
          onChange={(e) =>
            setUserInput({
              ...userInput,
              topic: e.target.value,
            })
          }
          placeholder={placeholder}
          disabled={isLoading}
        />

        <Select
          onValueChange={(value) =>
            setUserInput({
              ...userInput,
              level: value,
            })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select your experience level" />
          </SelectTrigger>
          <SelectContent sideOffset={6}>
            <SelectGroup>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <Button
        type="submit"
        className="w-full flex items-center"
        disabled={!userInput.topic.trim() || !userInput.level || isLoading}
      >
        {isLoading ? (
          <p className="flex items-center gap-1">
            <Spinner className="size-3" />
            Generating your learning map...
          </p>
        ) : (
          <span>{buttonText}</span>
        )}
      </Button>
    </form>
  );
}
