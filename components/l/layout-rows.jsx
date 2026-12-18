import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u3zw-6bvj.css';
import '../../css/r/ry6k-gb-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u3zw-6bvj"/><rect class="ry6k-gb-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:layout-rows"} {...others} />);
}

export default Component;
