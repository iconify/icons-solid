import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p3f_0di9n.css';
import '../../css/o/o5c1qnbxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="p3f_0di9n"/><path class="o5c1qnbxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ai-video"} {...others} />);
}

export default Component;
