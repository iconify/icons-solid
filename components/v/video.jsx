import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p3f_0di9n.css';
import '../../css/q/qn5pn9o9t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="p3f_0di9n"/><path class="qn5pn9o9t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:video"} {...others} />);
}

export default Component;
