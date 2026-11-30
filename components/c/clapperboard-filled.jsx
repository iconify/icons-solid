import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/v83p15u_j.css';
import '../../css/m/mneywpbwl.css';
import '../../css/v/vpjk_mb2y.css';
import '../../css/z/zg--k6bai.css';
import '../../css/v/ve1fztb0w.css';
import '../../css/p/pls-9jzhq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGDLDFPbfR" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="v83p15u_j"/><path class="mneywpbwl"/></mask><g mask="url(#SVGDLDFPbfR)"><path class="vpjk_mb2y"/><path class="zg--k6bai"/><path class="ve1fztb0w"/><path class="pls-9jzhq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clapperboard-filled"} {...others} />);
}

export default Component;
