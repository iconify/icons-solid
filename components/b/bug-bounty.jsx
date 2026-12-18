import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u-djn6b_o.css';
import '../../css/j/jiwu7-btf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u-djn6b_o"/><path class="jiwu7-btf"/><line x1="12" x2="12" y1="11.5" y2="12.75"/><line x1="12" x2="12" y1="17.75" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bug-bounty"} {...others} />);
}

export default Component;
