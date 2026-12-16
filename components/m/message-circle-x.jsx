import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m53u6p1dx.css';
import '../../css/w/w6g_v_bjl.css';
import '../../css/p/p3jxcabxv.css';
import '../../css/n/n8gib-b6j.css';
import '../../css/b/bq9dwh9xe.css';
import '../../css/a/aq64uc35j.css';
import '../../css/m/m9gmrk2eq.css';
import '../../css/d/d3l27qb2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="m53u6p1dx wm-k"/><path class="w6g_v_bjl wm-deco"/><path class="p3jxcabxv wm-k"/><path class="n8gib-b6j wm-k"/><path class="bq9dwh9xe wm-shadow"/><path class="aq64uc35j wm-shine"/><path class="m9gmrk2eq wm-shine"/><path class="d3l27qb2w wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:message-circle-x"} {...others} />);
}

export default Component;
