import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vt5djrb-u.css';
import '../../css/i/iouiogbbe.css';
import '../../css/z/z3fhjfb9x.css';
import '../../css/r/r7yhyhb4y.css';
import '../../css/a/a9dfdu2yn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vt5djrb-u wm-k"/><path class="iouiogbbe wm-k"/><path class="wm-k z3fhjfb9x"/><path class="r7yhyhb4y wm-k"/><path class="a9dfdu2yn wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:kayak"} {...others} />);
}

export default Component;
