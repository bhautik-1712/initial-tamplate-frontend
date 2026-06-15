import ReactPaginate from "react-paginate";
import "./Pagination.scss";
import Skeleton from "../Skeleton";
import { useTranslation } from "react-i18next";

interface PaginationProps {
  pageCount: number;
  activePage?: number;
  totalCount: number;
  isLoading?: boolean;
  onPageChange: (page: string) => void;
}

const Pagination = ({ onPageChange, pageCount, activePage=1, totalCount, isLoading }: PaginationProps) => {
  const { t } = useTranslation();
  return (
    <>
      {isLoading ?
        <>
          <div className="custom-pgntion">
            <Skeleton width={200} height={20} />
            <ul className="pagination-wrap">
              {Array.from({ length: 3 }).map(() => {
                return (
                  <>
                    <li><div className='link skeleton-link'><Skeleton width='100%' height='100%' /></div></li>
                  </>
                );
              })}
            </ul>
          </div>
        </>
        :
        <>
          <div className="custom-pgntion">
            <p>
              {t("Common.Showing")} {" "}
              {(activePage - 1) * 10 + 1} {" "}
              {t("Common.to")} {" "}
              {Math.min(activePage * 10, totalCount)} {" "}
              {t("Common.of")} {" "}
              {totalCount} {" "}
              {t("Common.entries")}
            </p>
            <ReactPaginate
              forcePage={activePage - 1}
              breakLabel="..."
              breakLinkClassName="notPointer"
              className="pagination-wrap"
              nextLabel=""
              previousLabel=""
              onPageChange={(e) => { onPageChange(`${e.selected + 1}`); }}
              pageRangeDisplayed={3}
              marginPagesDisplayed={1}
              pageCount={pageCount}
              previousLinkClassName="icon-back"
              nextLinkClassName="icon-back"
              renderOnZeroPageCount={null}
              activeClassName="selected"
              disabledClassName="disable"
            />
          </div>
        </>
      }
    </>
  );
};

export default Pagination;
