// Main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MyComponent from "./Components/Components";
import CSSFileExample from "./ReactStyles/CSSFiles";
import InlineStyleExample from "./ReactStyles/Inlineconcepts";
import CSSModuleExample from "./ReactStyles/Modules";
import Shows from "./ReactProps/PropsFunctions";
import IfExample from "./ConditionalRendering/Ifelse";
import Greeting from "./ConditionalRendering/Inlineconditional";
import AndExample from "./ConditionalRendering/Logical";
import Course from "./TypesofExports/ExportDefault";
import { Applications } from "./TypesofExports/NamedExport";
import SwitchExample from "./ConditionalRendering/Switch";
import TernaryExample from "./ConditionalRendering/Ternary";
import DynamicMessage from "./Dynamic Content/ConditionalDC";
import MathExample from "./Dynamic Content/DCusingJS";
import App from "./Dynamic Content/DCusingProps";
import UserList from "./Dynamic Content/DLusingMap";
import FilterExample from "./Filters & Sorting/Filters";
import SortExample from "./Filters & Sorting/Sorting";
import StudentList from "./Filters & Sorting/Filter&Sort";
import ClickExample from "./ClickEvents/BasicClick";
import InlineClick from "./ClickEvents/InlineFunction";
import ParamClick from "./ClickEvents/ParametersClick";
import CounterClick from "./ClickEvents/UsestateClick";
import Counter from "./UseState/Counter";
import NameBox from "./UseState/Inputbox";
import Parent from "./MethodsasProps/BasicProps";
import Parents from "./MethodsasProps/ChildtoParent";
import ParentInput from "./MethodsasProps/InputProps";
import Parentmeeting from "./MethodsasProps/MultipleButtons";
import Parentsmeeting from "./MethodsasProps/ParentChildfuncCall";
import Firsttype from "./UseEffect/Firsttype";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Firsttype />
  </StrictMode>
);
