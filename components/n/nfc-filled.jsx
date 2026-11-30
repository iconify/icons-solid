import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/bzvgpacve.css';
import '../../css/r/r3t9rsb-v.css';
import '../../css/e/e1rz-obic.css';
import '../../css/t/t_tca-bfg.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGEVqOBNWE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bzvgpacve"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r3t9rsb-v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e1rz-obic"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_tca-bfg"/></g></mask><rect mask="url(#SVGEVqOBNWE)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nfc-filled"} {...others} />);
}

export default Component;
