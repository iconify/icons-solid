import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xol3axbhr.css';
import '../../css/u/ug3z9lush.css';
import '../../css/r/r9g7owbnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xol3axbhr"/><path class="ug3z9lush"/><path class="r9g7owbnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:log-in"} {...others} />);
}

export default Component;
