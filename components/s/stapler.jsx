import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xkjf12b3v.css';
import '../../css/d/dyonn-b0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xkjf12b3v"/><rect class="dyonn-b0y"/><line x1="5.5" x2="5.5" y1="12" y2="15.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stapler"} {...others} />);
}

export default Component;
