import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g_aycrbng.css';
import '../../css/w/ws-q3df1t.css';
import '../../css/v/vycaq5xzc.css';
import '../../css/u/ux7_wabaw.css';
import '../../css/w/w1l4yob1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="g_aycrbng"/><path class="ws-q3df1t"/><path class="vycaq5xzc"/><path class="ux7_wabaw"/><path class="w1l4yob1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:scan-heart"} {...others} />);
}

export default Component;
