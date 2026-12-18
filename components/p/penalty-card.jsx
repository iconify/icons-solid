import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l613x5b_t.css';
import '../../css/z/zo6znrbad.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l613x5b_t"/><rect class="zo6znrbad"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:penalty-card"} {...others} />);
}

export default Component;
