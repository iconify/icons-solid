import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/j177pubnz.css';
import '../../css/n/n8ne26bfb.css';
import '../../css/w/wvw09ac4m.css';
import '../../css/f/f51t-95hr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="j177pubnz"/><path class="n8ne26bfb"/><path class="wvw09ac4m"/><path class="f51t-95hr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-usd-busd"} {...others} />);
}

export default Component;
