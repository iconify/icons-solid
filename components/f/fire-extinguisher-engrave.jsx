import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/xdb1rabvl.css';
import '../../css/c/cyoc2lpaj.css';
import '../../css/u/uc4yfvbua.css';
import '../../css/z/zr6vzm8_u.css';
import '../../css/e/ehw52hb0i.css';
import '../../css/g/ge7ppybhh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k xdb1rabvl"/><path class="cyoc2lpaj wm-a"/><path class="uc4yfvbua wm-shadow"/><path class="wm-k zr6vzm8_u"/><path class="ehw52hb0i wm-k"/><path class="ge7ppybhh wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:fire-extinguisher-engrave"} {...others} />);
}

export default Component;
