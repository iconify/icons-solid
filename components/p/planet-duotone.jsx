import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b_oy9obbq.css';
import '../../css/b/b_sw7pb6q.css';
import '../../css/f/foizgdb_w.css';
import '../../css/u/ujmuu3btx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b_oy9obbq"/><path class="b_sw7pb6q"/></g><path class="foizgdb_w"/><path class="ujmuu3btx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:planet-duotone"} {...others} />);
}

export default Component;
