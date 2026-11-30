import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u0_d6sbrj.css';
import '../../css/h/hgjyjobhk.css';
import '../../css/r/r1f1s9nql.css';
import '../../css/m/m9fue2b8h.css';
import '../../css/b/bs7qipb-w.css';
import '../../css/i/iosag-ytp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u0_d6sbrj"/><path class="hgjyjobhk"/><path class="r1f1s9nql"/><path class="m9fue2b8h"/><path class="bs7qipb-w"/><path class="iosag-ytp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hospital-duotone"} {...others} />);
}

export default Component;
