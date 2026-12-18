import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pheov4-ca.css';
import '../../css/p/p-lc6zbjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pheov4-ca"/><path class="p-lc6zbjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:forward"} {...others} />);
}

export default Component;
