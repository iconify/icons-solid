import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yctgg2b3e.css';
import '../../css/f/f7ia31bkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="yctgg2b3e"/><path class="f7ia31bkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fitness-tracker"} {...others} />);
}

export default Component;
