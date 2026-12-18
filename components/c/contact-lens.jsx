import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x3mwie0jc.css';
import '../../css/s/sa825szea.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x3mwie0jc"/><path class="sa825szea"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:contact-lens"} {...others} />);
}

export default Component;
