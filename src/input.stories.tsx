import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  args: { label: "Email", placeholder: "you@example.com" }
};
export default meta;

type S = StoryObj<typeof Input>;
export const Default: S = {};
export const Error: S = { args: { error: "Invalid email" } };
