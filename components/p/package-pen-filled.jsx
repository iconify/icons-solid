import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bq76b9njo.css';
import '../../css/a/akrbnjtvl.css';
import '../../css/f/f_a0dvb7p.css';
import '../../css/s/s0y1hfbvt.css';
import '../../css/u/uhrp_wbff.css';
import '../../css/n/n97ntmbzx.css';
import '../../css/z/z_nvdnbwa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGrGOJ1dss" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bq76b9njo"/><path class="akrbnjtvl"/><path class="f_a0dvb7p"/></mask><g mask="url(#SVGrGOJ1dss)"><path class="s0y1hfbvt"/><path class="uhrp_wbff"/><path class="n97ntmbzx"/></g><path class="z_nvdnbwa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:package-pen-filled"} {...others} />);
}

export default Component;
