import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qb_vay_2b.css';
import '../../css/r/rs672ibty.css';
import '../../css/x/x1lp9172r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qb_vay_2b"/><path class="rs672ibty"/><path class="x1lp9172r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hex-hex-outline"} {...others} />);
}

export default Component;
