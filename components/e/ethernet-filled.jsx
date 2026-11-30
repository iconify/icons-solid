import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/idiq95btl.css';
import '../../css/z/zi4ece7jh.css';
import '../../css/k/kuis1lbzv.css';
import '../../css/h/h46ohboxn.css';
import '../../css/f/f-j0z4bqr.css';
import '../../css/l/l8sdc_guz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGweBEgebm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="idiq95btl"/><path class="zi4ece7jh"/><path class="kuis1lbzv"/><path class="h46ohboxn"/></mask><g mask="url(#SVGweBEgebm)"><path class="f-j0z4bqr"/><path class="l8sdc_guz"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ethernet-filled"} {...others} />);
}

export default Component;
