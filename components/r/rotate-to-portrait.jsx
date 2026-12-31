import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/foral-x5o.css';
import '../../css/o/ober_o3yl.css';
import '../../css/y/yd-k8ub2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="foral-x5o"/><path class="ober_o3yl"/><path class="yd-k8ub2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rotate-to-portrait"} {...others} />);
}

export default Component;
