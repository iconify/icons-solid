import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/izln-7bcg.css';
import '../../css/b/bf25gkout.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="izln-7bcg"/><path class="bf25gkout"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ligature"} {...others} />);
}

export default Component;
