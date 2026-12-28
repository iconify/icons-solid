import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fjnca_gyl.css';
import '../../css/i/i8r8n6bue.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fjnca_gyl"/><path class="i8r8n6bue"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:square-arrow-down-enter"} {...others} />);
}

export default Component;
