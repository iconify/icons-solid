import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7q9cg9gy.css';
import '../../css/d/dpe-bbbjy.css';
import '../../css/e/e5vka-bdw.css';
import '../../css/r/rbm6ynb0s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="c7q9cg9gy"/><path class="dpe-bbbjy"/><path class="e5vka-bdw"/><circle class="rbm6ynb0s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:airbag"} {...others} />);
}

export default Component;
