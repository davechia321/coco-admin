import React from 'react'
import styled from 'styled-components';
import LoadingBar from "react-top-loading-bar";
import Header from './Header';


const Layout = ({children }: any) => {
	// @ts-ignore
	
	const [progress, setProgress] = React.useState(0);

	
    React.useLayoutEffect(() => {
		setProgress(100);
	  }, []);

	return (
		<StyledMain>
            <Header></Header>
            <div className='body'>
				<LoadingBar
					color="rgb(42 108 143)"
					progress={progress}
					height={3}
					waitingTime={500}
					loaderSpeed={500}
					style={{userSelect: 'none'}}
				/>
            	<div className='ml-auto mr-auto w100'>
					{children}
				</div>
			</div>
        </StyledMain>
	) 
};
 
export default Layout;


const StyledMain = styled.div`
	background-color:  ${({ theme }) => (theme.bgColor2)};
	color:  ${({ theme }) => (theme.text)};
	display: flex;
	flex-direction: row;
	@media (max-width: 1024px) {
		display: block;
	}
	.body {
		margin-left: 20%;
		width: 100%;
		@media (max-width: 1024px) {
			margin-left: 0;
			padding: 1rem;
		}
	}
`