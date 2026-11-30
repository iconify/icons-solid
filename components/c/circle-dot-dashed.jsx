import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kk4jau-ja.css';
import '../../css/g/grdpdpbtl.css';
import '../../css/z/z8spwmbns.css';
import '../../css/u/uj32emr_x.css';
import '../../css/z/z6kttinyg.css';
import '../../css/h/hff1u1a3p.css';
import '../../css/q/q0fv-pb4m.css';
import '../../css/g/gkra9ac7q.css';
import '../../css/c/cxjf4bc6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kk4jau-ja"/><path class="grdpdpbtl"/><path class="z8spwmbns"/><path class="uj32emr_x"/><path class="z6kttinyg"/><path class="hff1u1a3p"/><path class="q0fv-pb4m"/><path class="gkra9ac7q"/><path class="cxjf4bc6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-dot-dashed"} {...others} />);
}

export default Component;
