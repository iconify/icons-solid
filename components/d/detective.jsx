import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_39gvwpm.css';
import '../../css/t/ter-71ure.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z_39gvwpm"/><path class="ter-71ure"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:detective"} {...others} />);
}

export default Component;
