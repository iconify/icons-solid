import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pti0akbdb.css';
import '../../css/y/y-_u56bui.css';
import '../../css/t/txp8n6bll.css';
import '../../css/b/b7thxjbep.css';
import '../../css/h/h3y0vub_i.css';
import '../../css/u/u2sbz-bbw.css';
import '../../css/w/wlueul36z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pti0akbdb wm-k"/><path class="wm-k y-_u56bui"/><path class="txp8n6bll wm-k"/><path class="b7thxjbep wm-k"/><path class="h3y0vub_i wm-shine"/><path class="u2sbz-bbw wm-a"/><path class="wlueul36z wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:square-play"} {...others} />);
}

export default Component;
