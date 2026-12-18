import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xt2r5pbnd.css';
import '../../css/x/xrd65c3-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xt2r5pbnd"/><path class="xrd65c3-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:badge-star"} {...others} />);
}

export default Component;
