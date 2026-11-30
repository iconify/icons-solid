import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n_oazkbgu.css';
import '../../css/a/a0j7c0beb.css';
import '../../css/s/syu60vbzu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n_oazkbgu"/><path class="n_oazkbgu"/><path class="a0j7c0beb"/><path class="syu60vbzu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:backspace-duotone"} {...others} />);
}

export default Component;
