import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gopfbgj7b.css';
import '../../css/o/o_zsisz7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gopfbgj7b"/><path class="o_zsisz7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smart-display"} {...others} />);
}

export default Component;
