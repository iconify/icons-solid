import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u81vhnb-j.css';
import '../../css/s/sor3d462h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u81vhnb-j"/><path class="sor3d462h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:liver"} {...others} />);
}

export default Component;
