import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/b/b2dksbbko.css';
import '../../css/b/bg4qp2emn.css';
import '../../css/b/bx538ccpg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="b2dksbbko"/><path class="bg4qp2emn wm-a"/><path class="bx538ccpg wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:toaster-solid"} {...others} />);
}

export default Component;
