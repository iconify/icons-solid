import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m71l4q_0s.css';
import '../../css/j/jo_egqj5e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m71l4q_0s"/><path class="jo_egqj5e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:egg"} {...others} />);
}

export default Component;
