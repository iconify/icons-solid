import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/l_v3mer7v.css';
import '../../css/z/zn_euluvf.css';
import '../../css/m/mg149ac8a.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/y/yvwbi-etd.css';
import '../../css/m/m8n_3d3oq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGEBzK4bzd" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="l_v3mer7v"/><path class="zn_euluvf"/></mask><g mask="url(#SVGEBzK4bzd)"><path class="mg149ac8a"/><path class="asi6h5wiw"/></g><path class="yvwbi-etd"/><path class="m8n_3d3oq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:drive-download-filled"} {...others} />);
}

export default Component;
