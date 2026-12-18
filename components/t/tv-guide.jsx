import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pigkl8b5a.css';
import '../../css/l/lu79v2bdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="pigkl8b5a"/><path class="lu79v2bdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tv-guide"} {...others} />);
}

export default Component;
