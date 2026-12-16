import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/g62bm4b9o.css';
import '../../css/a/azclkyszo.css';
import '../../css/k/ky7tbjezr.css';
import '../../css/u/uq15oihif.css';
import '../../css/r/rn9at4brp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="g62bm4b9o wm-k"/><path class="azclkyszo wm-a"/><path class="ky7tbjezr wm-shadow"/><path class="uq15oihif wm-k"/><path class="rn9at4brp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mic-2-engrave"} {...others} />);
}

export default Component;
