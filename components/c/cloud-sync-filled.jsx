import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/emnsndbcr.css';
import '../../css/d/dl5nlbcmd.css';
import '../../css/p/pql4s9ojn.css';
import '../../css/g/g_v-u7sva.css';
import '../../css/f/fw276ebjc.css';
import '../../css/w/w7en90-wl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG3zkUob7w" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="emnsndbcr"/><path class="dl5nlbcmd"/></mask><g mask="url(#SVG3zkUob7w)"><path class="pql4s9ojn"/></g><path class="g_v-u7sva"/><path class="fw276ebjc"/><path class="w7en90-wl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cloud-sync-filled"} {...others} />);
}

export default Component;
