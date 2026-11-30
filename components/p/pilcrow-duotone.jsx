import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vtbegvb4p.css';
import '../../css/i/irle5z6zy.css';
import '../../css/e/e8uv0pb6o.css';
import '../../css/d/dnqz908jw.css';
import '../../css/e/ebqdv0b7e.css';
import '../../css/j/jmx652bhe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vtbegvb4p"/><path class="irle5z6zy"/><path class="e8uv0pb6o"/><path class="dnqz908jw"/><path class="ebqdv0b7e"/><path class="jmx652bhe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pilcrow-duotone"} {...others} />);
}

export default Component;
