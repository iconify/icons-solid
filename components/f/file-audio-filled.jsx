import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/v/v67d-cxea.css';
import '../../css/p/pfqju4b4u.css';
import '../../css/m/m_gy07b_m.css';
import '../../css/r/rnxn9db_o.css';
import '../../css/q/q8f-5wbai.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG9yRwcdOt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="v67d-cxea"/></mask><mask id="SVGyw5MCNvJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pfqju4b4u"/></mask><g mask="url(#SVG9yRwcdOt)"><path class="m_gy07b_m"/></g><path class="rnxn9db_o"/><g mask="url(#SVGyw5MCNvJ)"><path class="q8f-5wbai"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-audio-filled"} {...others} />);
}

export default Component;
