import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cq6u-731h.css';
import '../../css/t/tkul9rbvp.css';
import '../../css/y/ytopibb5c.css';
import '../../css/j/jbu4ykalm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="cq6u-731h"/><path class="tkul9rbvp"/><circle class="ytopibb5c"/><path class="jbu4ykalm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:id-badge"} {...others} />);
}

export default Component;
