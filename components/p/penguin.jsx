import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_oszvbkj.css';
import '../../css/a/a1qxz5bhb.css';
import '../../css/w/w6_e62b1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b_oszvbkj"/><circle class="a1qxz5bhb"/><path class="w6_e62b1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:penguin"} {...others} />);
}

export default Component;
