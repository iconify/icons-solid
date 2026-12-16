import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oopcznbsk.css';
import '../../css/x/xnnvc-b5p.css';
import '../../css/n/nbps47b1j.css';
import '../../css/b/b_u37ccff.css';
import '../../css/m/mvf3ujpwf.css';
import '../../css/i/i8eeiac5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oopcznbsk wm-k"/><path class="wm-k xnnvc-b5p"/><path class="nbps47b1j wm-a"/><circle class="b_u37ccff wm-s"/><circle class="mvf3ujpwf wm-s"/><circle class="i8eeiac5l wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:holi-splash-duo"} {...others} />);
}

export default Component;
