import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aehrlhbbr.css';
import '../../css/j/j0kdbt7kg.css';
import '../../css/o/ow3a-bfpf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="aehrlhbbr"/><path class="j0kdbt7kg"/><path class="ow3a-bfpf"/><path class="aehrlhbbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mirror-rectangular-duotone"} {...others} />);
}

export default Component;
