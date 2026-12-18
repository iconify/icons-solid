import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d9b6t1bjf.css';
import '../../css/r/ry4gdhbod.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d9b6t1bjf"/><path class="ry4gdhbod"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trending-flat"} {...others} />);
}

export default Component;
