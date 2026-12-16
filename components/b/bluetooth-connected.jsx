import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qwhs9kbxw.css';
import '../../css/i/iciecoiax.css';
import '../../css/v/vh0qqsrip.css';
import '../../css/e/elg23jy0c.css';
import '../../css/o/oo3b5t13u.css';
import '../../css/j/jvetpi09u.css';
import '../../css/z/z0b9ftbrr.css';
import '../../css/y/ykj2kp0sv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qwhs9kbxw wm-shadow"/><path class="iciecoiax wm-k"/><path class="vh0qqsrip wm-k"/><path class="elg23jy0c wm-k"/><path class="oo3b5t13u wm-k"/><path class="jvetpi09u wm-k"/><path class="wm-shine z0b9ftbrr"/><path class="wm-a ykj2kp0sv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:bluetooth-connected"} {...others} />);
}

export default Component;
