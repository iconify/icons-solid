import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/buib65b_i.css';
import '../../css/n/n2bn_hm8o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="buib65b_i"/><path class="n2bn_hm8o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corner-left-turn-down"} {...others} />);
}

export default Component;
