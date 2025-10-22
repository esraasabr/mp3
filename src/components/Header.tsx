import styled from 'styled-components';

const StyledHeader=styled.header`
    background-color: #344E41;
    color: #fff;
    padding-bottom: 1%;
    padding-left: 1%;
    text-align: left;
    
    @media screen and (max-width: 1000px){
        text-align: center;
    }
`

export default function Header() {
    return (
        <StyledHeader>
            <h1>Esraa Sabr</h1>
            <p> My online Resume</p>
        </StyledHeader>
    )
}