import React, { ReactNode } from "react";
import { useDispatch } from "react-redux";
import "../SiteModal.scss";
import { useTranslation } from "react-i18next";

export interface DeleteLogoutModalProps {
  title: ReactNode;
  show: boolean;
  setshow: (show: boolean) => void;
  Delete?: boolean;
  IconClass?: string;
  SolidBTNText: string;
  deleteItem: (payload: any, callback: () => any) => any;
  payload?: any;
  invalidate?: () => void;
  IconColor?: string;
}

const DeleteLogoutModal = ({ title, show, setshow, Delete, IconClass, SolidBTNText, deleteItem, payload, invalidate, IconColor="$primary" }: DeleteLogoutModalProps) => {

  const dispatch = useDispatch();
  const { t } = useTranslation();

  const CloseModal = () => {
    setshow(false);
    document.body.classList.remove("open-modal");

    dispatch(deleteItem(payload, () => {
      if (typeof invalidate === "function") {
        invalidate();
      }
    }));
  };

  const CancelModal = () => {
    setshow(false);
    document.body.classList.remove("open-modal");
  };

  return (
    <>
      <div className={`site-modal ${Delete ? t("Common.Delete") : ""} ${show === true ? "show" : ""}`}>
        <div className='modal-boday'>
          <i className={IconClass} style={{ color: IconColor }}></i>
          <h2>{title}</h2>
          <div className='flex items-center justify-center modal-btn-group'>
            <div className='border-btn modal-btn cancel-btn' onClick={CancelModal}>{t("Common.Cancel")}</div>
            <div className='solid-btn modal-btn' onClick={CloseModal}>{SolidBTNText}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default React.memo(DeleteLogoutModal);
