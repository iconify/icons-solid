import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsin-bbya.css';
import '../../css/t/trf4k8b4g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="vsin-bbya"/><circle class="trf4k8b4g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:circles-overlap"} {...others} />);
}

export default Component;
