import { showStaffBoxs } from "./staff";
import {
  avarageDataStocks,
  avarageBrokenFixed,
  avarageOrdesFoods,
} from "./avarage-data";
export const dashboardItems = (element) => {
  element.insertAdjacentHTML(
    "afterbegin",
    `<div class='w-full p-2  flex flex-row gap-2' id="dashboard-item-staff"></div> 
    <div class='w-full p-2  grid grid-cols-4 grid-rows-3 gap-2' id="dashboard-item-avarage-data"></div>
    <div class='w-full p-2  flex flex-row *:flex-1 gap-2 relative pt-5' id="dashboard-item-orders-foods">
    <span class="absolute text-[12px] top-0 left-2 opacity-30">avarage foods & others sell</span>
    </div> 
    <div class='w-full px-2' id="dashboard-item-broken">
    <span class="block ml-1 text-[12px] mb-1 opacity-30">persetation have been fixed</span>
    </div>
   
    `,
  );
  // staff
  showStaffBoxs("dashboard-item-staff");

  // avaraga stocks use in a month
  avarageDataStocks("dashboard-item-avarage-data");

  // persetation broken have fixed
  avarageBrokenFixed("dashboard-item-broken");

  // avarage orders foods & others
  avarageOrdesFoods("dashboard-item-orders-foods");
  return;
};

export default dashboardItems;
