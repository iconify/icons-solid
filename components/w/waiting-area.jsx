import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhn6e5m5l.css';
import '../../css/k/kknfx-b8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lhn6e5m5l"/><rect class="kknfx-b8g"/><line x1="6" x2="6" y1="17" y2="20.75"/><line x1="18" x2="18" y1="17" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:waiting-area"} {...others} />);
}

export default Component;
