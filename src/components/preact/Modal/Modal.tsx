import type { ComponentChildren, FunctionComponent } from "preact";
import { useState } from "preact/hooks";
import styles from "./Modal.module.scss";

type Props = { buttonText: string; children: ComponentChildren };
const Modal: FunctionComponent<Props> = ({ buttonText, children }) => {
    const [isOpen, setOpen] = useState(true);
    const closeModal = () => setOpen(false);
    return (
        <div
            className={styles.container}
            style={{ display: isOpen ? "flex" : "none" }}
        >
            <div className={styles.modal}>
                {children}
                <button className={styles.button} onClick={closeModal}>
                    {buttonText}
                </button>
            </div>
        </div>
    );
};
export { Modal };
