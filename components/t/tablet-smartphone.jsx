import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jrszhuuyx.css';
import '../../css/e/efhpd-bzs.css';
import '../../css/i/i3tyh6x7u.css';
import '../../css/o/omm63-7hn.css';
import '../../css/n/ndpbx0clk.css';
import '../../css/i/iekjjrm7a.css';
import '../../css/n/nwu5t_bev.css';
import '../../css/r/rf9fz0pxo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jrszhuuyx wm-k"/><path class="efhpd-bzs wm-a"/><path class="i3tyh6x7u wm-k"/><path class="omm63-7hn wm-k"/><path class="ndpbx0clk wm-a"/><path class="iekjjrm7a wm-shadow"/><path class="nwu5t_bev wm-shine"/><path class="rf9fz0pxo wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:tablet-smartphone"} {...others} />);
}

export default Component;
