import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gakjz0bue.css';
import '../../css/w/wraebz6aq.css';
import '../../css/v/vktdhdc-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gakjz0bue"/><path class="wraebz6aq"/><path class="vktdhdc-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:headset-filled"} {...others} />);
}

export default Component;
