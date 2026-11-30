import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/ya-zj9bzc.css';
import '../../css/k/k70dtxn9w.css';
import '../../css/o/oyh722gtz.css';
import '../../css/s/swa2_qbpn.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGutCCwcGk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ya-zj9bzc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k70dtxn9w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oyh722gtz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="swa2_qbpn"/></g></mask><rect mask="url(#SVGutCCwcGk)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phone-nfc-filled"} {...others} />);
}

export default Component;
