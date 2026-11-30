import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bsu3wtblt.css';
import '../../css/r/rtwxhbwcj.css';
import '../../css/q/qb6uxr3-e.css';
import '../../css/l/l9nc7mizg.css';
import '../../css/w/wzbtc512b.css';
import '../../css/s/s_oksbbea.css';
import '../../css/u/uilgr-blv.css';
import '../../css/q/qfybojpch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGJ477geur" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bsu3wtblt"/><path class="rtwxhbwcj"/></mask><g mask="url(#SVGJ477geur)"><path class="qb6uxr3-e"/><path class="l9nc7mizg"/><path class="wzbtc512b"/></g><path class="s_oksbbea"/><path class="uilgr-blv"/><path class="qfybojpch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:banknote-up-filled"} {...others} />);
}

export default Component;
