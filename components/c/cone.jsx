import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xsyjbhb_h.css';
import '../../css/t/t0q-fjb3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xsyjbhb_h"/><path class="t0q-fjb3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cone"} {...others} />);
}

export default Component;
