import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/ttf8vwbpq.css';
import '../../css/q/qwg57kboo.css';
import '../../css/q/q2oe92bfx.css';
import '../../css/i/ims1dfb-q.css';
import '../../css/r/r43ne_64v.css';
import '../../css/s/sxoyl-lct.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ttf8vwbpq"/><path class="qwg57kboo"/><path class="q2oe92bfx"/><path class="ims1dfb-q"/><path class="r43ne_64v"/><path class="sxoyl-lct"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:finger-scan-outline"} {...others} />);
}

export default Component;
