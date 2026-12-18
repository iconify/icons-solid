import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lgyyb3b8w.css';
import '../../css/j/j8m2_q44j.css';
import '../../css/d/dp9gem99m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lgyyb3b8w"/><path class="j8m2_q44j"/><circle class="dp9gem99m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:redo-dot"} {...others} />);
}

export default Component;
