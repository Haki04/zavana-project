import { getCookie } from "../controller/controller";

export const avarageDataStocks = (parent) => {
  document.getElementById(parent).insertAdjacentHTML(
    "afterbegin",
    `
    <div class='row-span-3 col-span-3 bg-gray-50 relative flex justify-center items-center' id="stocks-iventory">
    </div>
    <div class=" bg-yellow-100 h-fit border" id="">
        <select class="bg-white w-full p-2 " onchange="showStocksInventory('stocks-iventory', this.value)">
          <option value="" disabled selected>section</option>
          <option value="hk">hk</option>
          <option value="fo">fo</option>
          <option value="ktn">ktn</option>
          <option value="eng">eng</option>
        </select>
    </div>
    <div class='row-span-3 bg-white overflow-scroll flex flex-col justify-start gap-2 p-1 ' id="item-stocks">
    </div>`,
  );
  return showStocksInventory("stocks-iventory", "hk");
};

const getStocks = async (section) => {
  const responses = await fetch(
    `${import.meta.env.VITE_URL_SERVER_DEV}/api/stocks?avarage_section=${section}`,
  ).then((res) => res.json());
  return responses;
};

const showStocksInventory = async (parent, section) => {
  const responses = await getStocks(section);
  document.getElementById(parent).innerHTML = "";
  document.getElementById("item-stocks").innerHTML = "";
  if (responses.data.length == 0)
    return (
      document.getElementById(parent).insertAdjacentHTML(
        "beforeend",
        `<span class="absolute top-0 left-2 text-[12px] opacity-30">using stock per month</span>
        <span class='bg-gray-200 p-2 block w-[50%]'>kosong</span>`,
      ),
      document
        .getElementById("item-stocks")
        .insertAdjacentHTML(
          "afterbegin",
          `<span class='bg-gray-200 p-2 block w-full'>kosong</span>`,
        )
    );

  return document.getElementById(parent).insertAdjacentHTML(
    "afterbegin",
    `
      <span class="absolute top-0 left-2 text-[12px] opacity-30">using stock per month</span>
    <div class="w-full h-[300px] border-l-2 border-gray-400 border-b-2 p-2  flex gap-2 items-end cursor-pointer">
      ${responses.data
        .map((item) => {
          let avarage =
            (item.restock_count[0].count / item.restock_count[0].all) * 100;
          return `
            <div class="bg-gray-200 hover:bg-white shadow group w-[50px] h-[${parseInt(avarage)}%] relative"><span class="block w-full text-center">${parseInt(avarage)}%</span>
            <span class="absolute z-10 bg-white group-hover:block top-5 hidden transition   w-max px-2 left-full">${item.name}</span>
            </div>
         `;
        })
        .join("")}
    </div>
    `,
    document.getElementById("item-stocks").insertAdjacentHTML(
      "afterbegin",
      `
      ${responses.data
        .map((item) => {
          return `<span class="${item.total == 0 ? `bg-red-100` : `bg-white`} shadow w-full flex px-1 *:flex-1 *:text-[16px]">
        <span class="truncate">${item.name}</span>
        <span>: ${item.total} ${item.satuan}</span>
        </span>`;
        })
        .join("")}
      `,
    ),
  );
};

// fixed broken
export const avarageBrokenFixed = async (parent) => {
  const data_broken = await getAvarageBrokens();
  const fixed_broken = data_broken.data.filter(
    (item) => item.status == "selesai",
  );
  let avarage_fixed = parseInt(
    (fixed_broken.lenght / data_broken.data.lenght) * 100,
  );
  return document.getElementById(parent).insertAdjacentHTML(
    "beforeend",
    `
    <div class="w-full grid grid-cols-4 grid-cols-2 gap-2 *:p-1  relative">
    <div class="w-full h-full absolute top-0 left-0 z-10 bg-white/80 flex justify-center items-center">proses</div>
        <div class=" border-2 col-span-3 h-[50px]">
            <div class="bg-red-100 w-[${avarage_fixed}%] h-full"></div>
        </div>
        <div class="bg-yellow-100 h-[50px]">p</div>
        <div class="col-span-4 gap-2 *:rounded grid grid-cols-4 *:flex-1 *:h-[100px]">
           ${[1, 2, 3]
             .map(
               (
                 item,
               ) => ` <div class="bg-green-200 grid grid-cols-2 grid-rows-2 *:flex *:items-center overflow-hidden">
             
                  <span class="block col-span-2 bg-white uppercase p-2 ">wall ${item}</span>
                  <span class="block w-full bg-green-300 uppercase p-2 text-[14px]">fixed : ${item}</span>
                  <span class="block w-full bg-yellow-300 uppercase p-2 text-[14px]">queue : ${item}</span>
            </div>`,
             )
             .join("")}
        </div>
    </div>
    `,
  );
};

const getAvarageBrokens = async () => {
  const responses = await fetch(
    `${import.meta.env.VITE_URL_SERVER_DEV}/api/report`,
  ).then((res) => res.json());

  return responses;
};

// orders foods & others sell
export const avarageOrdesFoods = (parent) => {
  return document.getElementById(parent).insertAdjacentHTML(
    "afterbegin",
    `${[1, 2, 3]
      .map(
        (
          item,
        ) => ` <div class="w-full h-full absolute top-0 left-0 z-10 bg-white/80 flex justify-center items-center">proses</div>
        
        <div class="h-[100px] border flex flex-row *:flex-1 *:p-2 *:flex *:items-center rounded overflow-hidden">
      <span class="block bg-amber-100">foods ${item}</span>
      <span class="block">sell : ${item}</span>
      </div>`,
      )
      .join("")}`,
  );
};

window.showStocksInventory = showStocksInventory;
