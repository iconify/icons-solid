import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jlff1nrkb.css';
import '../../css/z/zi_rtix3b.css';
import '../../css/s/sl-ue2blc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jlff1nrkb"/><line x1="12" x2="12" y1="9.85" y2="13"/><rect class="zi_rtix3b"/><path class="sl-ue2blc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:edge-computing"} {...others} />);
}

export default Component;
