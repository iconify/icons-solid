import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/r6fmagbnk.css';
import '../../css/x/xtp1jp3dy.css';
import '../../css/j/jayq51bhb.css';
import '../../css/g/gqtcpbddk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="r6fmagbnk wm-k"/><path class="wm-s xtp1jp3dy"/><path class="jayq51bhb"/><path class="gqtcpbddk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:door-lock"} {...others} />);
}

export default Component;
