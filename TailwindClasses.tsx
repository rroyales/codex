export default function TailwindClasses(){


const chatNotification = {
    display: "flex",
    maxWidth: 24 + "rem",
    margin: 0 + "auto",
    padding: 1.5 + "rem",
    borderRadius: 0.5 +"rem",
    backgroundColor: "#fff",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
  }
const chatNotificationLogoWrapper = {
    flexShrink: 0,
  }
 const chatNotificationLogo = {
    height: 3 + "rem",
    width: 3 + "rem",
  }
 const chatNotificationContent = {
    marginLeft: 1.5 + "rem",
    paddingTop: 0.25 + "rem",
  }
  const chatNotificationTitle = {
    color: "#1a202c",
    fontSize: 1.25 + "rem",
    lineHeight: 1.25,
  }
  const chatNotificationMessage ={
    color: "#718096",
    fontSize: 1 + "rem",
    lineHeight: 1.5,
  }

return(
<>
<div style={chatNotification}>
  <div style={chatNotificationLogoWrapper}>
    <img style={chatNotificationLogo} src="/img/logo.svg" alt="ChitChat Logo" />
  </div>
  <div style={chatNotificationContent}>
    <h4 style={chatNotificationTitle}>ChitChat</h4>
    <p style={chatNotificationMessage}>You have a new message!</p>
  </div>
</div>

<h1>///////////////////////////////////////////////////</h1>


<div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4">
  <div className="flex-shrink-0">
    <img className="h-12 w-12" src="/img/logo.svg" alt="ChitChat Logo" />
  </div>
  <div>
    <div className="text-xl font-medium text-black">ChitChat</div>
    <p className="text-gray-500">You have a new message!</p>
  </div>
</div>

 
   

       <h1>Tailwind Classes</h1>
         <p>m-6 is equal to 6 pixels</p>
         <p>margin: 1.5 rem in regular css </p>
         <p>1 rem is equal to 4x pixels</p>
            1.5 x 4 = 6
     </>

)}
