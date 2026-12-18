import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y6zqpq30n.css';
import '../../css/s/syn8thn9h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y6zqpq30n"/><path class="syn8thn9h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:button-battery"} {...others} />);
}

export default Component;
