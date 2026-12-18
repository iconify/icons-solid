import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w10_li1sp.css';
import '../../css/j/j_f8j5b3m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w10_li1sp"/><path class="j_f8j5b3m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:session-replay"} {...others} />);
}

export default Component;
