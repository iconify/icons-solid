import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g18a2mbmd.css';
import '../../css/j/jak4b-b5c.css';
import '../../css/u/ui_k-7b0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g18a2mbmd"/><path class="jak4b-b5c wm-a"/><path class="ui_k-7b0d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lamp-floor-duo"} {...others} />);
}

export default Component;
