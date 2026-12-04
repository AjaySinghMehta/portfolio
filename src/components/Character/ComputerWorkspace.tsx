import { createPortal } from "react-dom";
import MacDesktop from "./MacDesktop";
import DeskKeyboard from "./DeskKeyboard";
import type { KeyMotion } from "./utils/typingHands";
import useDeskTyping from "./utils/useDeskTyping";
export default function ComputerWorkspace({screenHost,keyboardHost,theme,onThemeChange,onClose,onKeyMotion}:{screenHost:HTMLElement;keyboardHost:HTMLElement;theme:"dark"|"light";onThemeChange:(value:"dark"|"light")=>void;onClose:()=>void;onKeyMotion:(event:KeyMotion)=>void}) {
 const typing=useDeskTyping(screenHost);
 return <>{createPortal(<MacDesktop theme={theme} onThemeChange={onThemeChange} onEdit={typing.edit} onClose={onClose}/>,screenHost)}{createPortal(<DeskKeyboard onKeyMotion={onKeyMotion} theme={theme} onPress={typing.press} onClose={onClose}/>,keyboardHost)}</>;
}


