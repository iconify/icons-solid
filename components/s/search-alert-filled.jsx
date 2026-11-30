import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uadm6lbug.css';
import '../../css/v/vognxi5hq.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/d/d-86gqbxp.css';
import '../../css/t/t03598l6x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGNZwqSb2o" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uadm6lbug"/></mask><g mask="url(#SVGNZwqSb2o)"><path class="vognxi5hq"/><path class="ik_uxnbab"/></g><path class="d-86gqbxp"/><path class="t03598l6x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:search-alert-filled"} {...others} />);
}

export default Component;
