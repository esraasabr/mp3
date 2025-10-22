import {useState} from 'react';
import {useColorChanger} from "./Hook.tsx";
import styled from "styled-components";

export default function Calculator(){
    const [one, setOne] = useState("");
    const [two, setTwo] = useState("");
    const [output, setOutput] = useState("Output");
    const color = useColorChanger(output);

    function doAdd() {
        setOutput(String(Number(one) + Number(two)))
    }
    function doSubtract() {
        setOutput(String(Number(one) - Number(two)))
    }
    function doMultiply() {
        setOutput(String(Number(one) * Number(two)))
    }
    function doDivide() {
        setOutput(String(Number(one) / Number(two)))
    }
    function doPower() {
        let result= 1;
        for (let i=0; i<Number(two); i++){
            result*=Number(one);
        }
        setOutput(String(result));

    }

    function doClear() {
        setOne(" ");
        setTwo(" ");
        setOutput("Output");
    }

    const StyledDiv = styled.div`
        width: 60%;
        margin: 1% auto;
        padding: 2% 4% 2% 4%;
        background-color: #DAD7CD;
        border: 1px solid #588157;
        border-radius: 3%;
        text-align: center;
    `;
    const StyledH1 = styled.h1`
        padding-bottom: 3%;
        font-size: calc(2px + 1.5vw);
        
        @media screen and (max-width: 1000px){
            font-size: calc(2px + 2vw);
            
        }
    `
    const StyledInput = styled.input`
        width:90%;
        padding: 2%;
        margin-bottom: 3%;
        border: 1px solid #588157;
        border-radius: 2%;
    `

    const StyledButton = styled.button`
        padding: 8% 2%;
        background-color: #A3B18A;
        color: #fff;
        border: none;
        border-radius: 2%;
    `
    const StyledButtonsGrid = styled.div`
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1%;
        margin-bottom: 4%;
    `;

    const StyledH2 = styled.h2`
        font-size: calc(2px + 1.5vw);
        
        @media screen and (max-width: 1000px){
            font-size: calc(2px + 2vw);
            
        }
    `
    return (
    <StyledDiv>
            <StyledH1>Calculator</StyledH1>
            <label> Give me a number: </label><StyledInput value={one} onChange={(e) => setOne(e.target.value)}/>
            <label> Give me a number: </label><StyledInput value={two} onChange={(e) => setTwo(e.target.value)}/>
            <StyledButtonsGrid>
                <StyledButton onClick={doAdd}>Add</StyledButton>
                <StyledButton onClick={doSubtract}>Subtract</StyledButton>
                <StyledButton onClick={doMultiply}>Multiply</StyledButton>
                <StyledButton onClick={doDivide}>Divide</StyledButton>
                <StyledButton onClick={doPower}>Power</StyledButton>
                <StyledButton onClick={doClear}>Clear</StyledButton>
            </StyledButtonsGrid>
            <StyledH2 style={{color}}>{output}</StyledH2>
        </StyledDiv>


        )



}
