import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wnbradbbd.css';
import '../../css/k/kxdazcbii.css';
import '../../css/b/ba25kp92g.css';
import '../../css/z/zlgt8wbrn.css';
import '../../css/o/obkkop0wz.css';
import '../../css/f/fi-u_vqxp.css';
import '../../css/s/scl0ygb-n.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="wnbradbbd"/><path class="kxdazcbii"/><path class="ba25kp92g"/><path class="zlgt8wbrn"/><path class="obkkop0wz"/><path class="fi-u_vqxp"/><path class="scl0ygb-n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pr-1x1"} {...others} />);
}

export default Component;
