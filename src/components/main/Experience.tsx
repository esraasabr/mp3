import styled from 'styled-components';

const StyledDiv = styled.div`
    margin: auto 0;
    padding-top: 3%;
`

const StyledH1 = styled.h1`
    padding-bottom: 2%;
`

const StyledP = styled.p `
    text-align: left;
    padding-left: 7%;
    font-size: calc(2px + 1.5vw);
    
    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.9vw);
    }
`

const StyledLi = styled.li`
    margin: 1%;
    border-left: .5px solid #588157;
    padding-left: 5%;
    padding-bottom: 2%;
    text-align: left;
    font-size: calc(2px + 1.2vw);

    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.7vw);
    }

`

const StyledUl = styled.ul`
    list-style: none;
    padding-left: 1%;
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


export default function Experience(){
    return(
        <StyledMain>
            <StyledH1> Experience </StyledH1>
            <StyledDiv>
                <StyledP><strong>BU Office of Orientation</strong></StyledP>
                <StyledP><strong>Data Analyst/ Program Coordinator</strong> <em>Current</em></StyledP>
                <StyledUl>
                    <StyledLi>Collected, sorted, and analyzed hundreds of student survey results using Excel. Created a presentation
                        with result breakdowns for administration.</StyledLi>
                    <StyledLi>Communicated with over 3,000 incoming students and families to answer questions and ensure they were
                        fully prepared for orientation.</StyledLi>
                    <StyledLi>Planned and organized orientation events for more than 1,000 students, handling logistics and
                        coordinating sessions.</StyledLi>
                    <StyledLi>Led projects to ensure student accommodation during orientation, including creating call lists and
                        coordinating with a team of over 60 student facilitators to assist registered students.</StyledLi>
                </StyledUl>
                <StyledP><strong>BU Office of Computing and Data Science Administration</strong></StyledP>
                <StyledP><strong>Office Assistant</strong> <em>Current</em></StyledP>
                <StyledUl>
                    <StyledLi>Assisted with day-to-day office operations of the Faculty of Computing and Data Science</StyledLi>
                    <StyledLi>Assisted with space maintenance, resupplying office supplies, setting up meetings, responding to
                        inquiries, and assisting faculty, staff, and students</StyledLi>
                </StyledUl>
            </StyledDiv>
        </StyledMain>
    )
}