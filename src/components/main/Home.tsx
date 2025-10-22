import styled from 'styled-components';
import Esraa from "../IMG_5453.jpeg";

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

const StyledHeading2=styled.h2`
    padding-bottom: 1%;
`

const StyledImg = styled.img`
    max-width: 300px;
    height: auto;
    padding-bottom: 5%;
    text-align: center;
    border-radius: 15%;
`


export default function Home(){
    return(
        <StyledMain>
            <h1 id={"main-title"}> Home </h1>
            {/*<StyledDiv>*/}
                <StyledHeading2><strong>Welcome to my website :D!</strong></StyledHeading2>
                <StyledImg src={Esraa} alt="Esraa"/>
                <p>Hello! I'm Esraa, a 4th year student at Boston University studying Computer Science and Biology. I grew up in
                    West Haven, CT, and moved to Boston for college. I'm passionate about health equity and social justice, and
                    I love coding, especially when it involves finding creative solutions to real-world problems. Outside of
                    class, I enjoy reading, listening to music, and going to the gym. Welcome to my website! </p>
            {/*</StyledDiv>*/}
        </StyledMain>
    )
}