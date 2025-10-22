import styled from "styled-components";

const StyledH1=styled.h1`
    padding-bottom: 2%;
`;

const StyledH3=styled.h3`
    padding-bottom: 2%;
    padding-right: 23%;
    margin-left: 5%;
    margin-top: 5%;
    border-left: 1px solid #588157;
    font-size: calc(2px + 1.7vw);
`
const StyledH4=styled.h4`
    text-align: left;
    padding-left: 13%;
    
`
const StyledP = styled.p`
    text-align: left;
    padding-left: 13%;
`

const StyledH5= styled.h5`
    padding-top: 3%;
    padding-left: 13%;
    text-align: left;
    font-size: calc(2px + 1.3vw);
`

const StyledUl=styled.ul`
    margin: 3% 0 3% 8%;
    padding-right: 15%;
`

const StyledLi = styled.li`
    padding-bottom: 1%;
    list-style: none;
    margin: 3% 0 3% 8%;
    padding-right: 15%;
    border-left: 1px dashed #588157;
`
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

export default function Edu(){
    return(
        <StyledMain>
            <StyledH1> Education </StyledH1>
                <StyledH3>Boston University</StyledH3>
                <StyledP>B.A. in Computer Science and minor in Biology</StyledP>
                <StyledH4><em>May 2026</em></StyledH4>
                <StyledH5><strong> Relevant Coursework:</strong></StyledH5>
                <StyledUl>
                    <StyledLi>Data Science Tools & Applications</StyledLi>
                    <StyledLi>Introduction to Analysis of Algorithms</StyledLi>
                    <StyledLi>Database Systems</StyledLi>
                    <StyledLi>Software Engineering</StyledLi>
                </StyledUl>
                <StyledH3>West Haven High School</StyledH3>
                <StyledP>High school diploma</StyledP>
                <StyledH4><em>June 2022</em></StyledH4>
        </StyledMain>
    )
}