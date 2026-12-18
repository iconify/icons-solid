import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nlzyrnbwh.css';
import '../../css/v/v2o475v8v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nlzyrnbwh"/><path class="v2o475v8v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hoodie"} {...others} />);
}

export default Component;
