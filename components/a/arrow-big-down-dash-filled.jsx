import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iaxpi7ctx.css';
import '../../css/r/r63eyfh3e.css';
import '../../css/h/hn573acsp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="iaxpi7ctx"/><path class="r63eyfh3e"/><path class="hn573acsp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-big-down-dash-filled"} {...others} />);
}

export default Component;
