import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zt-tqqxoo.css';
import '../../css/o/oq30rod6w.css';
import '../../css/l/lk5jkdbvf.css';
import '../../css/n/nqgfblbhb.css';
import '../../css/c/c6i3j7cba.css';
import '../../css/k/k_1rr5e1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow zt-tqqxoo"/><path class="oq30rod6w"/><path class="lk5jkdbvf"/><path class="nqgfblbhb"/><path class="c6i3j7cba"/><path class="k_1rr5e1h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:message-square-heart"} {...others} />);
}

export default Component;
