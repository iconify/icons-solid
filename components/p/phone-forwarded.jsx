import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vntnuixxz.css';
import '../../css/r/r5-sj825m.css';
import '../../css/k/k1galtbso.css';
import '../../css/i/i0_9-5w-z.css';
import '../../css/x/xqxes1bdf.css';
import '../../css/q/q63as0b2g.css';
import '../../css/l/lvug-npvx.css';
import '../../css/l/l3mxbfb1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="vntnuixxz"/><path class="r5-sj825m"/><path class="k1galtbso"/><path class="i0_9-5w-z"/><path class="xqxes1bdf"/><path class="q63as0b2g"/><path class="lvug-npvx"/><path class="l3mxbfb1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:phone-forwarded"} {...others} />);
}

export default Component;
