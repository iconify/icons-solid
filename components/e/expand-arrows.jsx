import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qtj-xccdg.css';
import '../../css/i/ijmlacb2n.css';
import '../../css/s/sie-zsbta.css';
import '../../css/f/fsv7g_bbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qtj-xccdg"/><path class="ijmlacb2n"/><path class="sie-zsbta"/><path class="fsv7g_bbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:expand-arrows"} {...others} />);
}

export default Component;
