import styled from 'styled-components'

interface ModalInterface {
	show: boolean
	onClose?: Function
	closeOverlay?: boolean
	children?: any
}

export default function Modal({show, onClose, closeOverlay= true, children}: ModalInterface) {
	// @ts-ignore
	
	return <>
		{
			show && <StyledModal>
				<div className="overlay" onClick={() => {closeOverlay && onClose()}}></div>
				<div className="modal-container">
					{
						children
					}
				</div>
			</StyledModal>
		}
	</>
}

const StyledModal = styled.div`
	display: flex;
	position: fixed;
	width: 100vw;
	height: 100vh;
	z-index: 10001;
	top: 0;
	left: 0;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	align-content: center;
	-webkit-animation: fadein 0.2s; /* Safari, Chrome and Opera > 12.1 */
       -moz-animation: fadein 0.2s; /* Firefox < 16 */
        -ms-animation: fadein 0.2s; /* Internet Explorer */
         -o-animation: fadein 0.2s; /* Opera < 12.1 */
            animation: fadein 0.2s;
	@keyframes fadein {
		from { opacity: 0; }
		to   { opacity: 1; }
	}
	.overlay{
		position: fixed;
		background-color: ${({theme}) => theme.modalOverlay};
		width: 100%;
		height: 100%;
		left: 0;
		top: 0;
		opacity: ${({theme}) => theme.modalOpacity};
	}
	.modal-container{
		border-radius: 2rem;
		background-color: ${({theme}) => theme.modalBg};
		color: ${({theme}) => theme.text};
		padding: 1rem 2rem 2rem;
		position: absolute;
		max-width: 600px;
		min-width: 300px;
		margin-left: auto;
		width: 50%;
		z-index: 10002;
		max-height: 90vh;
		overflow-y: auto;
		@media (max-width: 768px) {
			margin: 0;
			width: 100%;
			border-radius: 0;
			position: fixed;
			bottom: 0;
			max-height: 80vh;
			padding: 0.5rem 0.5rem 1rem;
		}
	}
`
