import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i6apo745j.css';
import '../../css/y/yeyvx8bel.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i6apo745j"/><path class="yeyvx8bel"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:avalanche-avax-outline"} {...others} />);
}

export default Component;
