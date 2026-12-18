import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyo-r7waf.css';
import '../../css/l/ll08nvb9t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tyo-r7waf"/><path class="ll08nvb9t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-u-up-left"} {...others} />);
}

export default Component;
