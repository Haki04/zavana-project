let data_send = [];
let data_offline = [];

const showFormRegistration = async (parent, id) => {
  let data;
  if (id) {
    data = await getData(id);
  }
  document.getElementById(parent).insertAdjacentHTML(
    "afterbegin",
    `
    <div class="w-full h-full flex justify-center items-center absolute bg-white/50" id="parent-form-registration-guest">
      <div
        class="w-[300px] h-fit bg-white shadow border-2 border-gray-200 rounded flex flex-col justify-center gap-2 p-2 [&>div:not(div:last-child)]:shadow [&>*div>input]:p-2 [&>*div>input]:w-full"
        id="form-registration-guest"
      >
        <h1 class="w-full pl-2 text-2xl text-center capitalize">
          registration guest
        </h1>
        <div>
          <input type="text" name="" id="" placeholder="Name"  ${id ? `value="${data[0].name}"` : ``}/>
        </div>
        <div>
          <input type="text" name="" id="" placeholder="Phone-number" ${id ? `value="${data[0].phone_number}"` : ``}/>
        </div>
        <div>
          <input type="email" name="" id="" placeholder="Email" ${id ? `value="${data[0].email}"` : ``}/>
        </div>
        <div>
          <textarea class="min-h-[50px] max-h-[200px] w-full p-2" placeholder="address..">${id ? `${data[0].address}` : ``}</textarea>
        </div>
       <div class="flex flex-row *:flex-1 gap-2 px-2 *:rounded *:cursor-pointer">
       ${
         id
           ? ` <button
          onclick="validationForm('form-registration-guest', '${data[0].id}')"
          class="w-full bg-blue-100 p-2 capitalize"
        >
          update
        </button>`
           : ` <button
          onclick="validationForm('form-registration-guest')"
          class="w-full bg-blue-100 p-2 capitalize"
        >
          send
        </button>`
       }
       <button
          onclick="this.parentElement.parentElement.parentElement.remove()"
          class="w-full bg-red-100 p-2 capitalize"
        >
          cancel
        </button>
         
       </div>
      </div>
    </div>
    `,
  );
};

const validationForm = (parent, params) => {
  const data_item_form = [
    ...document.getElementById(parent).querySelectorAll("div"),
  ]
    .filter((item) => item.querySelector("input, textarea"))
    .map((item) => item.querySelector("input, textarea").value);

  for (const item of data_item_form) {
    if (item == "") return alert("data tidak boleh kosong");
  }

  data_send.push({
    name: data_item_form[0],
    phone_number: data_item_form[1],
    email: data_item_form[2],
    address: data_item_form[3],
  });

  sendFrom(data_send, params);
};

const sendFrom = async (data, params) => {
  if (data_send.length == 0) return;
  const responses = await fetch(
    `${import.meta.env.VITE_URL_SERVER_DEV}/api/registration${params ? `?params=${params}` : ``}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(...data),
    },
  ).then((item) => item.json());

  data_send = [];
  if (
    document.getElementById("form-registration-guest").getAttribute("data-set")
  )
    return showSignCorrect();
  if (document.getElementById("parent-form-registration-guest"))
    document.getElementById("parent-form-registration-guest").remove();
  if (responses.status == 200) return showDataRegistration("data-registration");
  if (responses.status != 200) return alert(responses.message);
};

const showSignCorrect = () => {
  document.getElementById("form-registration-guest").innerHTML = `
  <div class="bg-green-100">berhasil</div>
  `;
};

export const showDataRegistration = async (parent, data_filter) => {
  const data = data_filter ?? (await getData());
  document.getElementById(parent).innerHTML = "";
  if (data.length == 0)
    return (document.getElementById(parent).innerHTML =
      "<span class='bg-gray-200 shadow block w-1/2 text-center p-2'>kosong</span>");
  let status_stampel = "";
  data.map((item) => {
    switch (true) {
      case item.stampel_count < 7:
        status_stampel = "bg-gray-200";
        break;
      case item.stampel_count >= 7 && item.stampel_count < 10:
        status_stampel = "bg-yellow-200";
        break;
      default:
        status_stampel = "bg-green-200";
    }
    document.getElementById(parent).insertAdjacentHTML(
      "afterbegin",
      `
     <div
            class="w-full bg-gray-100 p-1 flex flex-row justify-between items-center *:flex-1 *:text-center *:truncate [&>*:not(:first-child)]:border-l-2"
          >
            <span class="relative"><span onclick="showDetail(${item.id})" class="cursor-pointer absolute top-0 left-0"><img src="/icon/info.png" class="w-[20px]" /></span>${item.name}</span>
            <span class="px-1">${item.email}</span>
            <span class="px-1">${item.address}</span>
            <span>${item.phone_number}</span>
            <span class="flex justify-center gap-2 *:px-2 items-center ">
              <span class="${status_stampel} tracking-wider">${item.stampel_count}x</span>
              <span class="cursor-pointer" onclick="${item.stampel_count < 10 ? `verifidedCodeStampelForm(${item.id})` : `claim(${item.id})`}">${item.stampel_count < 10 ? `<img class="w-[20px]" src="/icon/stampel.png" />` : `claim`}</span>
            </span>
            <span class="flex *:flex-1 px-2 gap-2">
              <span class="${item.status_member.status == `new` ? `bg-gray-200` : item.status_member.status != `claimed` ? `bg-green-200` : `bg-blue-200`} tracking-wider px-1">${item.status_member.status}${item.status_member.count == 0 ? `` : ` | ${item.status_member.count}x`}</span>
              <span class="bg-yellow-100 tracking-wider cursor-pointer" onclick="showFormRegistration('parent-registration', ${item.id})">edit</span>
            </span>
          </div>
    `,
    );
  });
};

const stampel = async (id) => {
  const responses = await fetch(
    `${import.meta.env.VITE_URL_SERVER_DEV}/api/registration/action?id=${id}`,
  ).then((res) => res.json());

  if (responses.status == 201) {
    data_offline = await getData();
    showDataRegistration("data-registration");
    return alert(`stampel ${responses.name} berhasil di tambah`);
  } else if (responses.status == 404) {
    return alert(`stampel ${responses.name} gagal di tambah !!!`);
  } else {
    return alert(`maaf sudah ${responses.message}`);
  }
};

const claim = async (id) => {
  const responses = await fetch(
    `${import.meta.env.VITE_URL_SERVER_DEV}/api/registration/action?id=${id}&params=c`,
  ).then((res) => res.json());
  if (responses.status == 201) {
    showDataRegistration("data-registration");
    return alert(`claim royalty atas nama ${responses.name} berhasil`);
  } else {
    return alert(
      `tindakan claim royalty atas nama ${responses.name} gagal !!!`,
    );
  }
};

const filterData = async (option) => {
  data_offline.length == 0 ? (data_offline = await getData()) : "";
  document.getElementById("filter-select").disabled =
    document.getElementById("filter-any").value != "";
  let data_filtered;
  if (["o", "l"].includes(option)) {
    data_filtered = data_offline.toSorted((a, b) =>
      option == "l"
        ? parseInt(a.id) - parseInt(b.id)
        : parseInt(b.id) - parseInt(a.id),
    );
  } else if (["m", "ll", "c", "a"].includes(option)) {
    data_filtered = data_offline.filter((item) => {
      if (option == "m") return parseInt(item.stampel_count) >= 5;
      if (option == "ll") return parseInt(item.stampel_count) <= 5;
      if (option == "c" || option == "a")
        return option == "c"
          ? (parseInt(item.status_member.count) > 0 &&
              item.status_member.status == "active") ||
              item.status_member.status == "claimed"
          : item.status_member.status == "active";
    });
  } else if (option == "all") {
    document.getElementById("filter-any").value = "";
    return showDataRegistration("data-registration");
  } else {
    data_filtered = data_offline.filter(
      (item) =>
        item.name.toLowerCase().startsWith(option.toLowerCase()) ||
        item.email.toLowerCase().startsWith(option.toLowerCase()) ||
        item.phone_number.toLowerCase().startsWith(option.toLowerCase()) ||
        item.name.toLowerCase().endsWith(option.toLowerCase()) ||
        item.email.toLowerCase().endsWith(option.toLowerCase()) ||
        item.phone_number.toLowerCase().endsWith(option.toLowerCase()),
    );
  }
  return showDataRegistration("data-registration", data_filtered);
};

const refreshData = () => {
  return showDataRegistration("data-registration");
};

const showDetail = async (id) => {
  (await getData(id)).map((item) => {
    document.getElementById("content-right").insertAdjacentHTML(
      "afterbegin",
      `
      <div class="absolute z-10 w-full h-full top-0 left-0 bg-white/50 flex justify-center items-center">
        <div class="w-[400px] [&>*:not(div:last-child,h1)]:shadow [&>div>:is(span,textarea)]:p-1 [&>div>span]:block flex flex-col gap-2 h-fit p-2 bg-white shadow rounded overflow-hidden">
        <h1 class="w-full text-center text-2xl tracking-wider">Detail</h1>
          <div class="w-full">
            <span class="">${item.name}</span>
          </div>
          <div class="w-full">
            <span class="">${item.email}</span>
          </div>
          <div class="w-full">
            <span class="">${item.phone_number}</span>
          </div>
          <div class="w-full">
            <textarea disabled class="w-full resize-none h-[70px] overflow-y-scroll">${item.address}</textarea>
          </div>
          <div class="w-full">
            <span class="w-full bg-gray-100 tracking-widest">code : ${item.status_member.code}</span>
          </div>
          <div class="w-full flex *:flex-1 p-2 gap-2 *:text-center">
            <span class="bg-orange-100">${item.stampel_count} stampel</span>
            <span class="bg-blue-100">${item.status_member.count} claimed</span>
            <span class="${item.status_member.status == `new` ? `bg-gray-100` : `bg-green-100`}">${item.status_member.status}</span>
          </div>
          <div class="w-full flex justify-center *:p-2 mt-4 *:flex-1 gap-2 *:rounded *:hover:shadow">
            <button class="bg-yellow-100 cursor-pointer" onclick="this.parentElement.parentElement.parentElement.remove()">close</button>
            <button class="bg-red-100 cursor-pointer" onclick="if(confirm('Ini akan mengapus permanen data dari ${item.name}'))deleteData(${item.id})">delete</button>
          </div>
        </div>
      </div>
      `,
    );
  });
};

const verifidedCodeStampelForm = async (id) => {
  (await getData(id)).map((item) => {
    document.getElementById("content-right").insertAdjacentHTML(
      "afterbegin",
      `
    <div class="absolute top-0 left-0 z-10 w-full h-full flex justify-center items-center bg-white/50">
      <div class="w-[300px] bg-white h-fit p-2 shadow flex flex-col [&>*:not(h1,span)]:flex-1 [&>*:not(h1,span)]:shadow gap-2 relative">
      <span class="absolute -right-5 -top-5 bg-transparent cursor-pointer" onclick="this.parentElement.parentElement.remove()">x</span>
      <h1 class="w-full text-2xl tracking-wider text-center">Verified to stampel</h1>
        <input class="bg-gray-100 shadow p-2 w-full text-center" value="${item.name}"/>
        <input class="bg-white shadow p-2 w-full text-center uppercase" autocomplete="off" placeholder="code here" id="code-stampel"/>
        <button class="bg-blue-100 p-2 w-1/2 translate-x-1/2  cursor-pointer mt-5" onclick="cekValidCodeStampel(${item.id},'${item.status_member.code}', document.getElementById('code-stampel'))">Verify</button>
      </div>
    </div>
    `,
    );
  });
};

const cekValidCodeStampel = (id, code, element) => {
  if (
    document.getElementById("code-stampel").value != "" &&
    document.getElementById("code-stampel").value.toUpperCase() ==
      code.toUpperCase() &&
    code
  ) {
    element.classList.replace("bg-white", "bg-green-100") ||
      element.classList.replace("bg-red-100", "bg-green-100");
    setTimeout(() => {
      if (confirm("Stampel ?")) stampel(id);
      element.parentElement.parentElement.remove();
    }, 1000);
  } else {
    element.classList.replace("bg-white", "bg-red-100");
  }
};

const getData = async (id) => {
  const responses = await fetch(
    `${import.meta.env.VITE_URL_SERVER_DEV}/api/registration${id ? `?id=${id}` : ``}`,
  ).then((res) => res.json());

  return responses.data;
};

const deleteData = async (id) => {
  const responses = await fetch(
    `${import.meta.env.VITE_URL_SERVER_DEV}/api/registration/delete?id=${id}`,
  ).then((res) => res.json());
  if (responses.status == 200)
    return (
      document.getElementById("parent-form-registration-guest").remove(),
      showDataRegistration("data-registration"),
      alert(responses.message)
    );
  else return alert(responses.message);
};

window.validationForm = validationForm;
window.showFormRegistration = showFormRegistration;
window.showDataRegistration = showDataRegistration;
window.verifidedCodeStampelForm = verifidedCodeStampelForm;
window.claim = claim;
window.filterData = filterData;
window.refreshData = refreshData;
window.showDetail = showDetail;
window.cekValidCodeStampel = cekValidCodeStampel;
window.deleteData = deleteData;
