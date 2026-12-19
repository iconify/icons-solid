import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f6d7hvbpv.css';
import '../../css/x/xb2zbr2we.css';
import '../../css/u/uzn5r62ue.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="f6d7hvbpv"/><path class="xb2zbr2we"/><path class="uzn5r62ue"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:harmony-one-bold"} {...others} />);
}

export default Component;
