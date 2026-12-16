import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/ozqqbpbqj.css';
import '../../css/x/xcy2d3byr.css';
import '../../css/j/jb5adq2ss.css';
import '../../css/t/ta_tpwh6k.css';
import '../../css/f/fqjd0pbxm.css';
import '../../css/l/l6ju18bmb.css';
import '../../css/q/q1xvjeb_s.css';
import '../../css/g/ghj0oobjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ozqqbpbqj wm-k"/><path class="wm-a xcy2d3byr"/><path class="jb5adq2ss wm-s"/><path class="ta_tpwh6k wm-shadow"/><path class="fqjd0pbxm wm-k"/><path class="l6ju18bmb wm-a"/><path class="q1xvjeb_s wm-s"/><path class="ghj0oobjh wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:monitor-speaker-engrave"} {...others} />);
}

export default Component;
