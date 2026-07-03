import {ArrowUp ,ArrowLeftRight,Landmark,ReceiptText,Users,ChartNoAxesCombined ,Wallet
   , CircleDollarSign, House,History, Subtitles,  
   Coins} from "lucide-react"
export const menuData={
    data:[
        {
            title:"CBETransfer",
            icon:ArrowUp,
            path:"/CBETransfer"
        },
         {
            title:"OtherTransfer",
            icon:ArrowLeftRight ,
            path:"/OtherTransfer"
        },
         {
            title:"Banking",
            icon:Landmark,
            path:"/banking"
        },
        {
          
            title:"Bills & Utilities",
            icon:ReceiptText,
            path:"/Bills & Utilities"  

        },
        {
          
            title:"Finance",
            icon:ChartNoAxesCombined ,
            path:"finance"  

        },
        {
          
            title:"People",
            icon:Users ,
            path:"/People"  

        }
    ]
}
export const bottomState ={
    menus:[
        {
            title:"Home",
            icon:House ,
            path:"/Home"
        },
       { title:"Accounts",
            icon: Landmark,
            path:"/Accounts"
       },
       {
        title:"Recents",
            icon: History ,
            path:"/Recents"
       },
    ]
}
export const othertransferData=[
    {
        title:"Wallet",
        icon:Wallet,
        path:"/wallet",
        Subtitle:"Wallet"

    },
   {title:"Transfer to other banks",
        icon:Landmark,
        path:"/other-banks",
        Subtitle:"Transfer to other banks"
    },
    {title:"Transfer to Micro Finances",
        icon:CircleDollarSign ,
        path:"/micro-finance",
        Subtitle:"Transfer to Micro Finances"
    },
    {title:"SACCO",
        icon:Coins,
        path:"/sacco",
        Subtitle:"SACCO"
    }

]