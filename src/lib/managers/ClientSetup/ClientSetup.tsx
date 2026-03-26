import { NetworkManager } from "@/lib/managers/NetworkManager";
import { ToastManager } from "@/lib/managers/ToastManager";
import { WindowResizeManager } from "@/lib/managers/WindowResizeManager";
import { WindowScrollManager } from "@/lib/managers/WindowScrollManager";

const ClientSetup = () => {
    return (
        <>
            <ToastManager />
            <WindowScrollManager />
            <WindowResizeManager />
            <NetworkManager />
        </>
    );
};

export default ClientSetup;
