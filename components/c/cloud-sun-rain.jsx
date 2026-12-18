import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/x/xto2_ebdl.css';
import '../../css/x/x03iscaci.css';
import '../../css/v/vevqqgpky.css';
import '../../css/s/s-1mn63rk.css';
import '../../css/f/frn3f73kk.css';
import '../../css/m/m_d4m4b-b.css';
import '../../css/p/plmc2mesh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4dcLLdoq" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="xto2_ebdl"/></mask></defs><g mask="url(#SVG4dcLLdoq)"><path class="x03iscaci"/></g><g mask="url(#SVG4dcLLdoq)"><path class="vevqqgpky"/></g><path class="s-1mn63rk"/><path class="frn3f73kk"/><path class="m_d4m4b-b"/><path class="plmc2mesh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-sun-rain"} {...others} />);
}

export default Component;
