import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q-nv3xb8t.css';
import '../../css/x/xe6pmgqng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q-nv3xb8t"/><path class="xe6pmgqng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:globe-dollar"} {...others} />);
}

export default Component;
