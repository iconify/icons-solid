import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/saqedjbve.css';
import '../../css/t/t749y29di.css';
import '../../css/m/mb7b9ublb.css';
import '../../css/u/u7w4hybiw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="saqedjbve"/><path class="t749y29di"/><path class="mb7b9ublb"/><path class="u7w4hybiw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-slash-outline"} {...others} />);
}

export default Component;
