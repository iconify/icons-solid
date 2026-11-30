import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/ekrtclbdn.css';
import '../../css/w/wa16grv7u.css';
import '../../css/c/c_hej3fvt.css';
import '../../css/e/erj_pw0mc.css';
import '../../css/h/htldm117r.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGWAAjlcKE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ekrtclbdn"/></mask><mask id="SVG0j44xK7s" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wa16grv7u"/></mask><g mask="url(#SVGWAAjlcKE)"><path class="c_hej3fvt"/></g><path class="erj_pw0mc"/><path class="htldm117r"/><g mask="url(#SVG0j44xK7s)"><path class="h5aasnoaq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:navigation-off-filled"} {...others} />);
}

export default Component;
