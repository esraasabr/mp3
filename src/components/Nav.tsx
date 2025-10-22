[]
import {Link} from "react-router";
import styled from "styled-components";

const StyledNav=styled.nav`
    background-color: #A3B18A;
    text-decoration-color: #BDC0AF;
    width: 30%;
    display: flex;
    justify-content: center;
    padding: 5px 0 5px;
    box-sizing: border-box;
    max-height:100vh;

    @media screen and (max-width: 1000px){
        #container{
            flex-direction: column;
        }
        width: 100%;
        margin-right: 0;
        margin-bottom: 16px;
        
    }
`;

const StyledNavUl=styled.ul`
    padding-left: 0;
    list-style: none;
    width: 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-size-adjust: 100%;
    
    @media screen and (max-width: 1000px){
        flex-direction: row;
    }
`

const StyledLi=styled.li`
    border: 1px solid #588157;
    border-radius: 5%;
    width: 60%;
    padding: 2%;
    margin: 10%;
    background-color: #DAD7CD;
    
    @media screen and (max-width: 1000px){
        margin: 0 auto;
        padding: 3px;
    }
`

const StyledLink=styled(Link)`
    display:block;
    text-decoration: none;
    color: #344E41;
    text-align:center;
    padding: 3% 4%;
`

export default function Nav(){
    return(
        <StyledNav>
            <StyledNavUl>
                <StyledLi><StyledLink to={`/`}>Home</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/education`}>Education</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/experience`}>Experience</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/skills`}>Skills</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/projects`}>Projects</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/leadership`}>Leadership</StyledLink></StyledLi>
            </StyledNavUl>
        </StyledNav>
    )
}