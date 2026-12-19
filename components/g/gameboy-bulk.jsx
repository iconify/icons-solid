import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ydl_ig43f.css';
import '../../css/w/wn1o0eb6j.css';
import '../../css/h/hegybfbwn.css';
import '../../css/w/w40s51f_p.css';
import '../../css/x/x8gk90bok.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ydl_ig43f"/><path class="wn1o0eb6j"/><path class="hegybfbwn"/><path class="w40s51f_p"/><path class="x8gk90bok"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gameboy-bulk"} {...others} />);
}

export default Component;
