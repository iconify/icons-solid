import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/j/jnm-lhbyo.css';
import '../../css/k/k0s1mob8v.css';
import '../../css/h/hxlym-b1r.css';
import '../../css/n/nr1mon8xt.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/d/dcgxhgb9u.css';
import '../../css/s/sy1_of8hx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGygwMuezi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jnm-lhbyo"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="k0s1mob8v"/></g><path class="hxlym-b1r"/><path class="nr1mon8xt"/><g mask="url(#SVGygwMuezi)"><path class="sxs-rfblv"/></g><path class="dcgxhgb9u"/><path class="sy1_of8hx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nut-off-filled"} {...others} />);
}

export default Component;
