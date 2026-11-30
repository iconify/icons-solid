import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rupc0hv-a.css';
import '../../css/a/ax7dfccfy.css';
import '../../css/a/ao5zf8bxq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rupc0hv-a"/><path class="ax7dfccfy"/><path class="ao5zf8bxq"/><path class="rupc0hv-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:balloon-duotone"} {...others} />);
}

export default Component;
