import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z2cu1n7fz.css';
import '../../css/w/wzbtc512b.css';
import '../../css/l/lv5w9wbqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z2cu1n7fz"/><path class="z2cu1n7fz"/><path class="wzbtc512b"/><path class="lv5w9wbqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:banknote-duotone"} {...others} />);
}

export default Component;
