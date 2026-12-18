import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ud_u4kb2p.css';
import '../../css/c/cl77yyo5q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ud_u4kb2p"/><rect class="cl77yyo5q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hard-hat"} {...others} />);
}

export default Component;
