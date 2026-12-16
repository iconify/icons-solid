import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l3r6dopmt.css';
import '../../css/t/tg6iw_dyv.css';
import '../../css/z/zw0sbsb6s.css';
import '../../css/e/eb99-ubam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l3r6dopmt"/><path class="tg6iw_dyv wm-a"/><path class="zw0sbsb6s"/><path class="eb99-ubam wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:walkie-talkie-duo"} {...others} />);
}

export default Component;
