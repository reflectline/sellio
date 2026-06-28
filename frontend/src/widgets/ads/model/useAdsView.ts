import {useSearchParams} from "react-router-dom";
import type {View} from "@/entities/ad/model/types.ts";

export const useAdsView = () => {
  const [ searchParams,setSearchParams] = useSearchParams();
  const currentView = searchParams.get("view");

  const view: View = currentView === "list" || currentView === "grid" ? currentView : "grid";

  return {
    searchParams,
    setSearchParams,
    view,
  };
}