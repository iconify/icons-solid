import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fneoiub9s.css';
import '../../css/r/r1r7slyge.css';
import '../../css/t/tguqotcqi.css';
import '../../css/y/yiaroubit.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fneoiub9s"/><path class="r1r7slyge"/><path class="tguqotcqi"/><path class="yiaroubit"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:brackets-duotone"} {...others} />);
}

export default Component;
