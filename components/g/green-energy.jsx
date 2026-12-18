import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ydwe7jzvo.css';
import '../../css/b/bmgttd0nj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ydwe7jzvo"/><path class="bmgttd0nj"/><line x1="6" x2="3.25" y1="18" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:green-energy"} {...others} />);
}

export default Component;
