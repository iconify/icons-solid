import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wnq0-hbkm.css';
import '../../css/b/ba8o_xb_i.css';
import '../../css/q/qbi4tsbhr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wnq0-hbkm"/><path class="ba8o_xb_i"/><path class="qbi4tsbhr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-3-bold"} {...others} />);
}

export default Component;
