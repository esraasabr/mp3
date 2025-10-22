import styled from "styled-components";

const StyledMain=styled.main`
    height: 100vh;
    width: 70%;
    background-color: #DAD7CD;
    color: #344E41;
    padding: 5% 5%;
    font-size: calc(2px + 1.5vw);
    
    @media screen and (max-width: 1000px){
        height: 100vh;
        width: 100%;
    }
`

const StyledP = styled.p`
    text-align: left;
    padding-left: 13%;
    font-size: calc(2px + 1vw);
    
    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.8vw);
    }
`

const StyledUl = styled.ul`
    padding-bottom: 1%;
    list-style:none;
    text-align: left;
    
    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.8vw);
    }
`
const StyledLi = styled.li`
    padding-left: 9%;
    margin: 4%;
    border-left: 1px solid #588157;
    font-size: calc(2px + 1.1vw);
    
    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.9vw);
    }
`


export default function Skills() {
    return (
        <StyledMain>
            <h1> Skills </h1>
            <div>
                <StyledP><strong>Programming Languages</strong></StyledP>
                <StyledUl>
                    <StyledLi>Java</StyledLi>
                    <StyledLi>Python</StyledLi>
                    <StyledLi>SQL</StyledLi>
                    <StyledLi>XML</StyledLi>
                </StyledUl>
                <StyledP><strong>Software</strong></StyledP>
                <StyledUl>
                    <StyledLi>Git</StyledLi>
                    <StyledLi>Github</StyledLi>
                    <StyledLi>Excel</StyledLi>
                    <StyledLi>VSCode</StyledLi>
                    <StyledLi>Spider</StyledLi>
                </StyledUl>
                <StyledP><strong>Languages</strong></StyledP>
                <StyledUl>
                    <StyledLi>Fluent in Arabic</StyledLi>
                </StyledUl>
            </div>
        </StyledMain>
    )
}