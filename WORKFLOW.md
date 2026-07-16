# WORKFLOW.md

# AI Workflow Comparison

## Feature Built

For this assignment, I built a **Chat Widget Settings Form** for my AI Chat Widget project. The form allows users to configure the bot name, welcome message, theme (Light, Dark, or System), and widget position while providing a live preview of the changes.

## Round 1 – Vague Prompt

In the first round, I used a very simple prompt: **"Build a React settings form."** Although the AI generated a basic form quickly, the output lacked clear validation rules, accessibility considerations, and user-friendly behavior. The Save button was always available, there were no meaningful validation messages, and the interface required additional manual improvements. Most of my time was spent reviewing the generated code, understanding its structure, and correcting missing functionality.

## Round 2 – Structured Prompt

In the second round, I provided a detailed prompt that specified the technologies, required fields, validation rules, accessibility requirements, responsive layout, and a verification step. The generated result was significantly better. The form included proper labels, inline validation messages, disabled the Save button until the form became valid, updated a live preview automatically, and provided a much cleaner user experience. The generated code was easier to review because the expected behavior had already been defined in the prompt.

## Comparison

The structured prompt produced a more reliable implementation. Validation logic was clearer, accessibility was improved through visible labels and semantic form controls, and the live preview reflected user input immediately. The overall review effort was lower because the generated solution matched the project requirements more closely. While the structured prompt took longer to write, it reduced debugging and manual editing time.

## AI Mistake I Caught

During testing, I noticed that the **Save Changes** button remained disabled even after entering valid input. After reviewing the generated JavaScript, I found that the validation logic was not updating the button state correctly. I corrected the event handling and verified the fix by testing multiple valid and invalid input combinations.

## Key Learning

This exercise demonstrated that effective AI-assisted development depends on writing precise prompts, verifying generated code, testing edge cases, and reviewing the final implementation rather than accepting the first output without validation.