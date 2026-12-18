import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hyh7bwb4d.css';
import '../../css/j/jk5t12b4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hyh7bwb4d"/><path class="jk5t12b4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dew"} {...others} />);
}

export default Component;
