import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q6x1yybjq.css';
import '../../css/f/f8ylmpg9o.css';
import '../../css/l/lriv5w59s.css';
import '../../css/v/vd0wg-hem.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q6x1yybjq"/><line x1="8.25" x2="9.75" y1="3" y2="3"/><path class="f8ylmpg9o"/><line x1="3" x2="3" y1="8.25" y2="9.75"/><path class="lriv5w59s"/><rect class="vd0wg-hem"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drag-drop"} {...others} />);
}

export default Component;
