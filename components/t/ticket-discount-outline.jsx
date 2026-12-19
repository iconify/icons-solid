import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c6lmrjbcr.css';
import '../../css/m/m-plg0-nm.css';
import '../../css/t/trbw70b6n.css';
import '../../css/d/dul3lacnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c6lmrjbcr"/><path class="m-plg0-nm"/><path class="trbw70b6n"/><path class="dul3lacnj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-discount-outline"} {...others} />);
}

export default Component;
