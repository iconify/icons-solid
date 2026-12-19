import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q2oe92bfx.css';
import '../../css/i/ims1dfb-q.css';
import '../../css/r/r43ne_64v.css';
import '../../css/s/sxoyl-lct.css';
import '../../css/l/l5_s-xbxm.css';
import '../../css/v/vlwab4w3m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="q2oe92bfx"/><path class="ims1dfb-q"/><path class="r43ne_64v"/><path class="sxoyl-lct"/><path class="l5_s-xbxm"/><path class="vlwab4w3m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:finger-scan-bold"} {...others} />);
}

export default Component;
