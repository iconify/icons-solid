import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnrh0cc7s.css';
import '../../css/k/kymx55buy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tnrh0cc7s"/><path class="kymx55buy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shopping-bag"} {...others} />);
}

export default Component;
