import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/lmsszbb-i.css';
import '../../css/o/oia1kdb3n.css';
import '../../css/c/chltz_7-o.css';
import '../../css/c/cggimfbdd.css';
import '../../css/w/wdd6pt0zt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="lmsszbb-i wm-shadow"/><path class="oia1kdb3n wm-shadow"/><path class="chltz_7-o"/><path class="cggimfbdd"/><path class="wdd6pt0zt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:flower-2"} {...others} />);
}

export default Component;
