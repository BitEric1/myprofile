import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MainContent from "@/components/MainContent";
import VerticalSidebar from "@/components/VerticalSidebar";

export default function Home() {
    return (
        <div className="">
            <VerticalSidebar />
            <Header />
            <MainContent />
            <Footer />
        </div>
    );
}
