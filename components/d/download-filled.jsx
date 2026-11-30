import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c6cyw1buq.css';
import '../../css/k/ki3biobba.css';
import '../../css/c/cowmgibza.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c6cyw1buq"/><path class="ki3biobba"/><path class="cowmgibza"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:download-filled"} {...others} />);
}

export default Component;
