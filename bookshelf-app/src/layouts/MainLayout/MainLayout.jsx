import { Outlet } from "react-router";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

function MainLayout() {
    return (
        <>
            <Header />
            <main className="section page-content">
                <div className="container">
                    <Outlet />
                </div>
            </main>
            <Footer />
        </>
    )
}
export default MainLayout;