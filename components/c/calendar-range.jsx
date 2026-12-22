import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qs_4m46ib.css';
import '../../css/y/yj1mqjb4a.css';
import '../../css/w/w5hczc4-w.css';
import '../../css/i/ibdx2m3aw.css';
import '../../css/i/i0ab-uuju.css';
import '../../css/q/qst6nkbfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qs_4m46ib"/><path class="yj1mqjb4a"/><path class="w5hczc4-w"/><path class="ibdx2m3aw"/><path class="i0ab-uuju"/><path class="qst6nkbfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:calendar-range"} {...others} />);
}

export default Component;
