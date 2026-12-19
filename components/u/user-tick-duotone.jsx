import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f2ez1skjr.css';
import '../../css/m/mf4p-vdga.css';
import '../../css/z/z09_jkr6y.css';
import '../../css/z/z4vspd0eb.css';
import '../../css/q/quun0obgz.css';
import '../../css/r/rrp_jbcoz.css';
import '../../css/f/f7riqnk-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f2ez1skjr"/><path class="mf4p-vdga"/><path class="z09_jkr6y"/></g><path class="z4vspd0eb"/><path class="quun0obgz"/><path class="rrp_jbcoz"/><path class="f7riqnk-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-tick-duotone"} {...others} />);
}

export default Component;
