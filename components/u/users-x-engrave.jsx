import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vldmtbckl.css';
import '../../css/e/e052gicpm.css';
import '../../css/x/xq-sjfbqc.css';
import '../../css/d/dxpbwuk7c.css';
import '../../css/f/fgf5ofbsz.css';
import '../../css/p/pg2z7mb-s.css';
import '../../css/r/rqu1vjbhv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="vldmtbckl wm-k"/><path class="e052gicpm wm-a"/><path class="wm-s xq-sjfbqc"/><path class="dxpbwuk7c wm-shadow"/><path class="fgf5ofbsz wm-k"/><path class="pg2z7mb-s wm-a"/><path class="rqu1vjbhv wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:users-x-engrave"} {...others} />);
}

export default Component;
