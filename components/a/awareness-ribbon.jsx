import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvbcp5b5z.css';
import '../../css/g/g_ktj4b5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bvbcp5b5z"/><path class="g_ktj4b5c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:awareness-ribbon"} {...others} />);
}

export default Component;
