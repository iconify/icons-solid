import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sx8wuyq_k.css';
import '../../css/n/n0_m4xblh.css';
import '../../css/w/wuovuxbsi.css';
import '../../css/q/qkwdj_b1h.css';
import '../../css/k/k7ck5w40o.css';
import '../../css/c/c7vvoc43a.css';
import '../../css/b/bmb184bsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMBNizc2Z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sx8wuyq_k"/></mask><g mask="url(#SVGMBNizc2Z)"><path class="n0_m4xblh"/><path class="wuovuxbsi"/></g><path class="qkwdj_b1h"/><path class="k7ck5w40o"/><path class="c7vvoc43a"/><path class="bmb184bsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:locate-fixed-filled"} {...others} />);
}

export default Component;
