import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0pc7-euq.css';
import '../../css/h/h6yfse_rn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u0pc7-euq"/><path class="h6yfse_rn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:copy-check"} {...others} />);
}

export default Component;
