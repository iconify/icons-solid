import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mgpcxbccn.css';
import '../../css/t/tnteunbbr.css';
import '../../css/g/gkbnwz1wa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mgpcxbccn"/><path class="tnteunbbr"/><path class="gkbnwz1wa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:auto-brightness-outline"} {...others} />);
}

export default Component;
