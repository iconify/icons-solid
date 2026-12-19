import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tilrzdtxv.css';
import '../../css/u/u_k186b8c.css';
import '../../css/a/a7dxcg02i.css';
import '../../css/l/lbw_nv2ii.css';
import '../../css/k/ktlcn9boq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tilrzdtxv"/><path class="u_k186b8c"/></g><path class="a7dxcg02i"/><path class="lbw_nv2ii"/><path class="ktlcn9boq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-duotone"} {...others} />);
}

export default Component;
