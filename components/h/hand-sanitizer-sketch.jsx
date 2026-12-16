import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kprh9acgb.css';
import '../../css/n/n86mf0b-h.css';
import '../../css/w/waff5mbkw.css';
import '../../css/e/efjcj5bnd.css';
import '../../css/c/c0u_1fbpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="kprh9acgb"/><path class="n86mf0b-h wm-k"/><path class="waff5mbkw wm-a"/><path class="efjcj5bnd wm-k"/><path class="c0u_1fbpe wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-sanitizer-sketch"} {...others} />);
}

export default Component;
