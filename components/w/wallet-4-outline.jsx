import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m4yjthzss.css';
import '../../css/b/bw0ip5loi.css';
import '../../css/w/w3sox1f-v.css';
import '../../css/t/t8j4sib1d.css';
import '../../css/g/gh2b-xbjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m4yjthzss"/><path class="bw0ip5loi"/><path class="w3sox1f-v"/><path class="t8j4sib1d"/><path class="gh2b-xbjs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-4-outline"} {...others} />);
}

export default Component;
