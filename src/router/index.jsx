import { createBrowserRouter } from "react-router-dom";
import Home from "../auth/Home";
import ForgotPassword from "../auth/ForgotPassword";
import VerifyOtp from "../auth/VerifyOtp";
import UpdatePassword from "../auth/UpdatePassword";
import DashboardHome from "../dashboardHome/DashboradHome";
import Main from "../layout/Main";
import Profile from "../dashboardMenu/headerMenu/Profile";
import EditProfiel from "../dashboardMenu/headerMenu/EditProfile";
import Settings from "../dashboardMenu/sidebarMenu/settings/Settings";
import PrivacyPolicy from "../dashboardMenu/sidebarMenu/settings/PrivacyPolicy/PrivacyPolicy";
import EditPrivacyPolicy from "../dashboardMenu/sidebarMenu/settings/PrivacyPolicy/EditPrivacyPolicy";
import TermsCondition from "../dashboardMenu/sidebarMenu/settings/termsCondition/TermsCondition";
import EditTermsCondition from "../dashboardMenu/sidebarMenu/settings/termsCondition/EditTermsCondition";
import ApprovedUsers from "../dashboardMenu/sidebarMenu/ApprovedUsers";
import ErrorPage from "./ErrorPage";
import AboutUs from "../dashboardMenu/sidebarMenu/settings/AboutUs/AboutUs";
import EditAboutUs from "../dashboardMenu/sidebarMenu/settings/AboutUs/EditAboutUs";
import Notification from "../dashboardMenu/headerMenu/Notification";
import Earnings from "../dashboardMenu/sidebarMenu/Earnings/Earnings";
import Categories from "../dashboardMenu/sidebarMenu/Categories/Categories";
import CategoryDetails from "../dashboardMenu/sidebarMenu/Categories/CategoryDetails";
import Appointment from "../dashboardMenu/sidebarMenu/Appointment/Appointment";
import Categoriess from './../dashboardMenu/sidebarMenu/CatagoriesMain/Categories';
import Recruitment from "../dashboardMenu/sidebarMenu/Recruitment/Recruitment";
import RecruitmentUserDetails from "../dashboardMenu/sidebarMenu/Recruitment/RecruitmentUserDetails";
import Transactions from "../dashboardMenu/sidebarMenu/Transactions/Transactions";
import Stations from "../dashboardMenu/sidebarMenu/Stations/Stations";
import Report from "../dashboardMenu/sidebarMenu/Report/Report";
import UserManagement from "../dashboardMenu/sidebarMenu/UserManagemant/UserManagemant";
import Logs from "../dashboardMenu/sidebarMenu/Logs/Logs";
import Maps from "../dashboardMenu/sidebarMenu/Maps/Maps";
import AdminList from "../dashboardMenu/sidebarMenu/AdminList/AdminList";
import UserNotification from "../dashboardMenu/sidebarMenu/UserNotification/UserNotification";
import PromoCode from "../dashboardMenu/sidebarMenu/PromoCode/PromoCode";
import UserFeedback from "../dashboardMenu/sidebarMenu/UserFeedback/UserFeedback";
import PaymentGateways from "../dashboardMenu/sidebarMenu/PaymentGateways/PaymentGateways";
import Package from "../dashboardMenu/sidebarMenu/Package/Package";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>,
    errorElement: <ErrorPage />,
  },
  {
    path: "forgotpassword",
    element: <ForgotPassword />,
  },
  {
    path: "verifyotp",
    element: <VerifyOtp />,
  },
  {
    path: "updatepassword",
    element: <UpdatePassword />,
  },
  {
    path: "/dashboard",
    element: <Main />,
    children: [
      {
        path: "home",
        element: (
          // <PrivateRoute>
          <DashboardHome />
          // </PrivateRoute>
        ),
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "editprofile",
        element: <EditProfiel />,
      },
      {
        path: "userslist",
        element: <ApprovedUsers />,
      },
      {
        path: "transactions",
        element: <Transactions />,
      },
      {
        path: "stations",
        element: <Stations />,
      },
      {
        path: "report",
        element: <Report />,
      },
      {
        path: "logs",
        element: <Logs />,
      },
      {
        path: "user-management",
        element: <UserManagement />,
      },
      {
        path: "maps",
        element: <Maps />,
      },
      {
        path: "adminlist",
        element: <AdminList />,
      },
      {
        path: "user-notification",
        element: <UserNotification />,
      },
      {
        path: "promo-code",
        element: <PromoCode />,
      },
      {
        path: "user-feedback",
        element: <UserFeedback />,
      },
      {
        path: "payment-gateways",
        element: <PaymentGateways />,
      },
      {
        path: "package",
        element: <Package />,
      },




      {
        path: "settings",
        element: <Settings />,
        // children:[
        //   {
        //     path:'/'
        //   }
        // ]
      },
      {
        path: "settings/privacypolicy",
        element: <PrivacyPolicy />,
      },
      {
        path: "settings/privacypolicy/editprivacypolicy",
        element: <EditPrivacyPolicy />,
      },
      {
        path: "settings/termcondition",
        element: <TermsCondition />,
      },
      {
        path: "settings/edittermcondition",
        element: <EditTermsCondition />,
      },

      {
        path: "settings/aboutus",
        element: <AboutUs />,
      },
      {
        path: "settings/editaboutus",
        element: <EditAboutUs />,
      },
      {
        path: "notification",
        element: <Notification />,
      },
    ],
  },
]);
