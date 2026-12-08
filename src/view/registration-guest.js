let data_send = [];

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
    .filter((item) => item.querySelector("input"))
    .map((item) => item.querySelector("input").value);

  for (const item of data_item_form) {
    if (item == "") return alert("data tidak boleh kosong");
  }

  data_send.push({
    name: data_item_form[0],
    phone_number: data_item_form[1],
    email: data_item_form[2],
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
  if (document.getElementById("parent-form-registration-guest"))
    document.getElementById("parent-form-registration-guest").remove();
  if (responses.status == 200) return showDataRegistration("data-registration");
  if (responses.status != 200) return alert(responses.message);
};

const showDataRegistration = async (parent) => {
  const data = await getData();
  document.getElementById(parent).innerHTML = "";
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
            <span>${item.name}</span>
            <span class="px-1">${item.email}</span>
            <span>${item.phone_number}</span>
            <span class="flex justify-center gap-2 *:px-2 items-center ">
              <span class="${status_stampel} tracking-wider">${item.stampel_count}x</span>
              <span class="cursor-pointer" onclick="stampel(${item.id})"><img class="w-[20px]" src="/icon/stampel.png" /></span>
            </span>
            <span >
              <span class="bg-green-100 p-2 tracking-wider">active</span>
              <span class="bg-yellow-100 p-2 tracking-wider cursor-pointer" onclick="showFormRegistration('parent-registration', ${item.id})">edit</span>
            </span>
          </div>
    `,
    );
  });
};

const stampel = async (id) => {
  const responses = await fetch(
    `${import.meta.env.VITE_URL_SERVER_DEV}/api/registration/stampel?id=${id}`,
  ).then((res) => res.json());

  if (responses.status == 201) {
    showDataRegistration("data-registration");
    return alert(`stampel ${responses.name} berhasil di tambah`);
  } else if (responses.status == 404) {
    return alert(`stampel ${responses.name} gagal di tambah !!!`);
  } else {
    return alert(`maaf sudah ${responses.message}`);
  }
};

const getData = async (id) => {
  const responses = await fetch(
    `${import.meta.env.VITE_URL_SERVER_DEV}/api/registration${id ? `?id=${id}` : ``}`,
  ).then((res) => res.json());

  return responses.data;
};

window.validationForm = validationForm;
window.showFormRegistration = showFormRegistration;
window.showDataRegistration = showDataRegistration;
window.stampel = stampel;
