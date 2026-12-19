import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/drro74rbt.css';
import '../../css/s/srhx_2brb.css';
import '../../css/w/w6vla_bje.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="drro74rbt"/><path class="srhx_2brb"/><path class="w6vla_bje"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buy-crypto-outline"} {...others} />);
}

export default Component;
