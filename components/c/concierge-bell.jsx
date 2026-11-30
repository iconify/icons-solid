import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i_z7ejbts.css';
import '../../css/j/jfdgrfbqy.css';
import '../../css/o/ox8nnkitm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i_z7ejbts"/><path class="jfdgrfbqy"/><path class="ox8nnkitm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:concierge-bell"} {...others} />);
}

export default Component;
