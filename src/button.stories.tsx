import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  args: { children: "Click me" }
};
export default meta;

type S = StoryObj<typeof Button>;
export const Primary: S = { args: { variant: "primary" } };
export const Ghost: S = { args: { variant: "ghost" } };
export const Danger: S = { args: { variant: "danger" } };
export const Loading: S = { args: { isLoading: true } };
