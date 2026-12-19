import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e3--csbus.css';
import '../../css/q/q9_m3jb2i.css';
import '../../css/d/dvcea3bee.css';
import '../../css/w/wuus676cp.css';
import '../../css/k/k6eu-hsqd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e3--csbus"/><path class="q9_m3jb2i"/><path class="dvcea3bee"/><path class="wuus676cp"/><path class="k6eu-hsqd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-full-bulk"} {...others} />);
}

export default Component;
