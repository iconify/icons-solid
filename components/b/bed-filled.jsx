import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gzwiu34fo.css';
import '../../css/q/q1b04_bmb.css';
import '../../css/l/ldhy71dwv.css';
import '../../css/b/bhgkydq8l.css';
import '../../css/p/pmuiqo95v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG4nRambpA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gzwiu34fo"/></mask><g mask="url(#SVG4nRambpA)"><path class="q1b04_bmb"/></g><path class="ldhy71dwv"/><path class="bhgkydq8l"/><path class="pmuiqo95v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bed-filled"} {...others} />);
}

export default Component;
