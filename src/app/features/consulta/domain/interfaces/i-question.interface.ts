import { IOption } from "./i-option.interface";

export interface IQuestion {
  id: number;
  title: string;
  question: string;
  options: IOption[];
}
