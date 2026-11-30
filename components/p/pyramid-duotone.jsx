import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/harmatb1d.css';
import '../../css/x/x64w0obso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="harmatb1d"/><path class="harmatb1d"/><path class="x64w0obso"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pyramid-duotone"} {...others} />);
}

export default Component;
