import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cdf079b3q.css';
import '../../css/o/octad8bms.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cdf079b3q"/><path class="octad8bms"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ab-repeat"} {...others} />);
}

export default Component;
