import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/g09r838-q.css';
import '../../css/d/dae-iqbwf.css';
import '../../css/w/w57m1rbdq.css';
import '../../css/w/waj3xvbex.css';
import '../../css/n/nrqokgbed.css';
import '../../css/m/mbp_w6jfq.css';
import '../../css/p/psuc6porc.css';
import '../../css/l/lovzk-b0h.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGHVouGeEf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g09r838-q"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dae-iqbwf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w57m1rbdq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="waj3xvbex"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nrqokgbed"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mbp_w6jfq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="psuc6porc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lovzk-b0h"/></g></mask><rect mask="url(#SVGHVouGeEf)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:haze-filled"} {...others} />);
}

export default Component;
