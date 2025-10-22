import styled from 'styled-components';

const StyledFooter=styled.footer`
    background-color: #344E41;
    color: #fff;
    padding-bottom: 1%;
    padding-left: 1%;
    text-align: left;
`

export default function Footer() {
    return (
        <StyledFooter>
            <p>All rights reserved &#169;</p>
        </StyledFooter>
    )
}