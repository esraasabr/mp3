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

const StyledDiv = styled.div`
    list-style: none;
    padding-left: 1%;
`

const StyledLi = styled.li`
    list-style: none;
    margin: 1%;
    border-left: .5px solid #588157;
    padding-left: 3%;
    padding-bottom: 2%;
    text-align: left;
    font-size: calc(2px + 1.2vw);
    
    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.6vw);
        
    }
`

const StyledH2 = styled.h2`
    font-size: calc(2px + 1.6vw);

    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.9vw);

    }
`

export default function Leadership() {
    return (
        <StyledMain>
            <h1 id={"main-title"}> Leadership </h1>
            <StyledDiv>
                <StyledH2><strong>Management Leadership for Tomorrow Career Preparation Fellow</strong></StyledH2>
                <ul>
                    <StyledLi>Accepted into a selective 18-month professional development program for high-achieving diverse talent</StyledLi>
                    <StyledLi>Complete business case studies and assignments to grow leadership and technical skills</StyledLi>
                    <StyledLi>Attend conferences hosted by industry leaders, such as Deloitte, LinkedIn, and Target.</StyledLi>
                </ul>
                <StyledH2><strong>Boston University Allocations Board Vice Chair</strong></StyledH2>
                <ul>
                    <StyledLi>Oversee the allocation of $1.2 million in funding to over 400 student clubs and organizations, ensuring
                        alignment with guidelines and organizational missions.</StyledLi>
                    <StyledLi>Collaborate with the Chair, Student Activities Office, and Dean’s Office to facilitate fair funding
                        decisions and support organizational success.</StyledLi>
                    <StyledLi>Lead weekly board meetings, manage the budget, and monitor spending to ensure efficient use of funds
                        throughout the semester and year.</StyledLi>
                </ul>
                <StyledH2><strong>Boston University’s Scarlet Key Honor Society Member</strong></StyledH2>
                <ul>
                    <StyledLi>Nominated by Boston University Faculty & Administration for accomplishment in student activities and
                        service that has enriched our community and brought recognition and honor to our university</StyledLi>
                </ul>
            </StyledDiv>
        </StyledMain>
    )
}