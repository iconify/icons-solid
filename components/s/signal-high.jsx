import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oby7dccps.css';
import '../../css/q/qp8hgcblb.css';
import '../../css/p/p-qi8-uqz.css';
import '../../css/n/ntiwnvaje.css';
import '../../css/j/j5lk9w5wc.css';
import '../../css/f/fr7jd8b_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="oby7dccps wm-shadow"/><path class="qp8hgcblb"/><path class="p-qi8-uqz"/><path class="ntiwnvaje"/><path class="j5lk9w5wc"/><path class="fr7jd8b_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:signal-high"} {...others} />);
}

export default Component;
