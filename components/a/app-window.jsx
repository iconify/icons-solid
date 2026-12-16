import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xoj7bjbhb.css';
import '../../css/p/pvb1r4bvf.css';
import '../../css/i/iedsuseya.css';
import '../../css/p/pt-g5cctl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow xoj7bjbhb"/><path class="pvb1r4bvf wm-shadow"/><path class="iedsuseya"/><path class="pt-g5cctl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:app-window"} {...others} />);
}

export default Component;
