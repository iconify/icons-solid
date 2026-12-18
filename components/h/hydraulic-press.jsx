import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ixcgxac6q.css';
import '../../css/z/z823mhqjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ixcgxac6q"/><line x1="12" x2="12" y1="10" y2="12.5"/><path class="z823mhqjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hydraulic-press"} {...others} />);
}

export default Component;
