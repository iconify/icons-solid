import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ipr6q5bcz.css';
import '../../css/l/ljtrztbdy.css';
import '../../css/c/ceymg603v.css';
import '../../css/f/f0ynk4onc.css';
import '../../css/a/a3-ibfbxm.css';
import '../../css/u/u35d8pbpi.css';
import '../../css/w/wajp7kbfl.css';
import '../../css/p/paiqlcboj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ipr6q5bcz"/><path class="ljtrztbdy"/><path class="ceymg603v"/></g><path class="f0ynk4onc"/><path class="a3-ibfbxm"/><path class="u35d8pbpi"/><path class="wajp7kbfl"/><path class="paiqlcboj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-remove-duotone"} {...others} />);
}

export default Component;
