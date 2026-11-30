import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dbnb20zge.css';
import '../../css/b/b_m5emb9k.css';
import '../../css/a/a7yibrbvw.css';
import '../../css/d/d2d_c9bjw.css';
import '../../css/r/rm_x1ibzv.css';
import '../../css/y/yn5e7pb-a.css';
import '../../css/b/brndpsbgh.css';
import '../../css/e/etd814bol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dbnb20zge"/><path class="b_m5emb9k"/><path class="a7yibrbvw"/><path class="d2d_c9bjw"/><path class="rm_x1ibzv"/><path class="yn5e7pb-a"/><path class="brndpsbgh"/><path class="etd814bol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hand-heart-duotone"} {...others} />);
}

export default Component;
