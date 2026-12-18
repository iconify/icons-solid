import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nxx3e4bfz.css';
import '../../css/x/xgnrmybqd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nxx3e4bfz"/><circle class="xgnrmybqd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moon-stars"} {...others} />);
}

export default Component;
