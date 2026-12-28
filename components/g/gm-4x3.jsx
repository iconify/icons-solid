import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dbwss0bxe.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/d/d2xzfjbmy.css';
import '../../css/s/szufp9uzp.css';
import '../../css/u/u_5oqmb_b.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="dbwss0bxe"/><path class="dwdj3_b_r"/><path class="d2xzfjbmy"/><path class="szufp9uzp"/><path class="u_5oqmb_b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gm-4x3"} {...others} />);
}

export default Component;
