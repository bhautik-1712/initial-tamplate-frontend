import { useTranslation } from "react-i18next";

const PageLoader = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className='fixed top-0 left-0 w-full h-screen flex items-center justify-center page-load'>
        <div className='loader'>
          <span className='loader-circle'></span>
          <span className='loader-text'>{t("Common.Loading")}</span>
        </div>
      </div>
    </>
  );
};

export default PageLoader;
