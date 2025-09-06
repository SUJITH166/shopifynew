const array = [
  {
    id: 1,
    order_status: "Order Confirmed",
    created_at: "2025-07-26T08:09:36Z",
  },
  {
    id: 2,
    order_status: "Processing",
    created_at: "2025-07-26T08:09:36Z",
  },
  {
    id: 3,
    order_status: "Dispatched",
    created_at: "2025-07-26T08:09:36Z",
  },
  {
    id: 4,
    order_status: "Out for Delivery",
    created_at: "2025-07-26T08:09:36Z",
  },
  {
    id: 5,
    order_status: "Delivered",
    created_at: "2025-07-26T08:09:36Z",
  },
];



const currentStepIndex = 1;

const trackerdiv = document.getElementById("tracking");

array.map((item, index) => {
  const stepDiv = document.createElement("div");
  stepDiv.classList.add("step");
  if (index <= currentStepIndex) {
    stepDiv.classList.add("completed");
  }
  const circle = document.createElement("div");
  circle.classList.add("circle");
  circle.textContent = item.id;

  const title = document.createElement("div");
  title.classList.add("step-title");
  title.textContent = item.order_status;

   const options = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  };

  const d = new Date(item.created_at);

  // const dtime= d.toLocaleTimeString();
  const ddate= d.toLocaleDateString(undefined,options);

  const time=document.createElement("div");
  time.classList.add("time");
  time.textContent=` ${ddate}`;

 
 stepDiv.appendChild(circle)
 title.appendChild(time)
 stepDiv.appendChild(title)
   


  trackerdiv.appendChild(stepDiv)
});