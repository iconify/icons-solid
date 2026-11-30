import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/wa6p_8x9b.css';
import '../../css/h/hb9r43t-n.css';
import '../../css/e/eyqc7edla.css';
import '../../css/d/d9c87xb3w.css';
import '../../css/n/n4jvdkgos.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRxSSIdXD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wa6p_8x9b"/></mask><mask id="SVGMqc7lboV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hb9r43t-n"/></mask><g mask="url(#SVGRxSSIdXD)"><path class="eyqc7edla"/><path class="d9c87xb3w"/></g><g mask="url(#SVGMqc7lboV)"><path class="n4jvdkgos"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:banana-filled"} {...others} />);
}

export default Component;
