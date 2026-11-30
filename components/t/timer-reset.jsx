import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k6c3mtgma.css';
import '../../css/r/rbxzdccul.css';
import '../../css/c/cn7uazbij.css';
import '../../css/h/hh02tz73t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k6c3mtgma"/><path class="rbxzdccul"/><path class="cn7uazbij"/><path class="hh02tz73t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:timer-reset"} {...others} />);
}

export default Component;
