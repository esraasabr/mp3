import Header from "./Header";
import Nav from "./Nav";
import Footer from "./Footer";
import {Route, Routes} from "react-router";
import Home from "./main/Home.tsx";
import Edu from "./main/Edu.tsx";
import Skills from "./main/Skills.tsx";
import Experience from "./main/Experience.tsx";
import Projects from "./main/Projects.tsx";
import Leadership from "./main/Leadership.tsx";
import styled from "styled-components";
// import "../App.css";

const StyledPageWrapper=styled.div`
    width: 80vw;
    background-color: #DAD7CD;
    margin: 0 auto;
    text-align: center;
`;

const StyledContainer=styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    
    @media screen and (max-width: 1000px){
        flex-direction: column;
    }
`;


export default function Root(){
    return (
        <StyledPageWrapper>
            <Header/>
            <StyledContainer>
                <Nav/>
                <Routes>
                    <Route path={`/`} element={<Home/>}/>
                    <Route path={`/education`} element={<Edu/>}/>
                    <Route path={`/skills`} element={<Skills/>}/>
                    <Route path={`/experience`} element={<Experience/>}/>
                    <Route path={`/projects`} element={<Projects/>}/>
                    <Route path={`/leadership`} element={<Leadership/>}/>
                </Routes>
            </StyledContainer>
            <Footer/>
        </StyledPageWrapper>

    )
}