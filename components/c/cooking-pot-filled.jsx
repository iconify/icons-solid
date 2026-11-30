import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gv4qxh_wy.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/b/b1u4-qboz.css';
import '../../css/h/hrg0q9p9p.css';
import '../../css/v/vikmkw4bx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gv4qxh_wy"/><path class="x26a8iq1c"/><path class="b1u4-qboz"/><path class="hrg0q9p9p"/><path class="vikmkw4bx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cooking-pot-filled"} {...others} />);
}

export default Component;
