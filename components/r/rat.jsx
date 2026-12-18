import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nx04eyvbm.css';
import '../../css/g/gd98bsbpb.css';
import '../../css/g/gaq0ebt3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nx04eyvbm"/><path class="gd98bsbpb"/><circle class="gaq0ebt3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rat"} {...others} />);
}

export default Component;
