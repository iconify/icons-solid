import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gi_l0xbgg.css';
import '../../css/c/clvdnoaat.css';
import '../../css/q/q13af7t1j.css';
import '../../css/q/qv3vwsbpw.css';
import '../../css/k/kyb-oew-b.css';
import '../../css/u/updi-jn1e.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGwDpj06zd" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gi_l0xbgg"/><path class="clvdnoaat"/><path class="q13af7t1j"/><path class="qv3vwsbpw"/><path class="kyb-oew-b"/><path class="updi-jn1e"/></mask><g mask="url(#SVGwDpj06zd)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dice-six-filled"} {...others} />);
}

export default Component;
