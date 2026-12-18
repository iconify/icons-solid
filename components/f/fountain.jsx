import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/llak8r6vj.css';
import '../../css/p/p5p6bjoyt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="llak8r6vj"/><line x1="12" x2="12" y1="12" y2="16"/><line x1="12" x2="12" y1="9.5" y2="4.5"/><path class="p5p6bjoyt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fountain"} {...others} />);
}

export default Component;
