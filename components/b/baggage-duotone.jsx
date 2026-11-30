import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w9fffmbia.css';
import '../../css/g/gyrh34b9h.css';
import '../../css/i/iubpqrbye.css';
import '../../css/z/zg1it3j5p.css';
import '../../css/g/g1fnoac-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w9fffmbia"/><path class="gyrh34b9h"/><path class="iubpqrbye"/><path class="zg1it3j5p"/><path class="g1fnoac-l"/><path class="w9fffmbia"/><path class="gyrh34b9h"/><path class="iubpqrbye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:baggage-duotone"} {...others} />);
}

export default Component;
