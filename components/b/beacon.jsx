import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f246mhb9o.css';
import '../../css/e/e1olh6bdo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f246mhb9o"/><path class="e1olh6bdo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:beacon"} {...others} />);
}

export default Component;
