import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e28du5b4m.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e28du5b4m"/><circle class="k5cuun4bu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:radioactive"} {...others} />);
}

export default Component;
