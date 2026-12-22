import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wdhak6boj.css';
import '../../css/x/xwkj7ka4k.css';
import '../../css/v/vnwa12kmh.css';
import '../../css/a/aydk6kvip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wdhak6boj"/><path class="xwkj7ka4k"/><path class="vnwa12kmh"/><path class="aydk6kvip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-check"} {...others} />);
}

export default Component;
