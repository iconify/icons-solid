import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/b/bd2zsebdg.css';
import '../../css/f/fwsu3316s.css';
import '../../css/l/l8hyjpbom.css';
import '../../css/s/sy5peybxn.css';
import '../../css/d/dr3xfyb-l.css';
import '../../css/r/ry8-x5ber.css';
import '../../css/c/cajdaubbu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="bd2zsebdg"/><path class="fwsu3316s"/><path class="l8hyjpbom"/><path class="sy5peybxn"/><path class="dr3xfyb-l"/><path class="ry8-x5ber"/><path class="cajdaubbu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-edit-outline"} {...others} />);
}

export default Component;
