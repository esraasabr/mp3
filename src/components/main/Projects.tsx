import styled from "styled-components";
import Calculator from "./Calculator.tsx";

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

const StyledH2 = styled.h2`
    font-size: calc(2px + 1vw);

    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 2vw);
    }
`

const StyledUl = styled.ul`
    list-style: none;
    padding-left: 1%;
    
   
`

const StyledLi = styled.li`
    margin: 1%;
    border-left: .5px solid #588157;
    padding-left: 3%;
    padding-bottom: 2%;
    text-align: left;
    font-size: calc(2px + 1vw);

    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.6vw);
    }
`

export default function Projects() {
    return(
        <StyledMain>
            <h1 id={"main-title"}> Projects </h1>
                <StyledH2>Interactive KMeans Clustering Web Application</StyledH2>
                <StyledUl>
                    <StyledLi>Designed and implemented a web application that visualized the KMeans clustering algorithm, allowing
                        users to explore the effects of different initialization methods (Random, Farthest First, KMeans++,
                        Manual) on clustering outcomes.</StyledLi>
                    <StyledLi>Developed a responsive user interface with features to generate datasets, manually select centroids,
                        and reset or step through the algorithm, providing users with an intuitive and educational
                        exploration of clustering dynamics.</StyledLi>
                </StyledUl>

                <StyledH2>Latent Sematic Analysis (LSA) Search Engine Web Application</StyledH2>
                <StyledUl>
                    <StyledLi>Built an interactive web application that utilized LSA to retrieve and rank the top 5 relevant
                        documents from the 20 Newsgroups dataset based on user queries, leveraging dimensionality
                        reduction with SVD and cosine similarity for relevance scoring.</StyledLi>
                    <StyledLi>Implemented a responsive user interface allowing users to input queries, view retrieved documents
                        with similarity scores, and analyze results through a dynamic bar chart visualization.</StyledLi>
                </StyledUl>
                <Calculator />
        </StyledMain>
    )
}