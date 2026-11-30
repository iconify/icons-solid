import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iq63o3bun.css';
import '../../css/g/g6u_r8eec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iq63o3bun"/><path class="g6u_r8eec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-up-to-line"} {...others} />);
}

export default Component;
