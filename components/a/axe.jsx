import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jonq8kbnh.css';
import '../../css/u/u_g_twbbh.css';
import '../../css/o/ocbw4bcfp.css';
import '../../css/y/yjzg_ib5j.css';
import '../../css/q/qdybgpj7i.css';
import '../../css/d/dq1l3oa3r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jonq8kbnh"/><path class="u_g_twbbh"/><path class="ocbw4bcfp wm-k"/><path class="wm-a yjzg_ib5j"/><path class="qdybgpj7i"/><path class="dq1l3oa3r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:axe"} {...others} />);
}

export default Component;
