import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/o/ojab8ub6g.css';
import '../../css/x/xyr82q5kq.css';
import '../../css/j/j7qc4_bkx.css';
import '../../css/e/e_zj2knjq.css';
import '../../css/q/qu37-hb7o.css';
import '../../css/c/c3uu0bc4i.css';
import '../../css/d/dv114zb8r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="ojab8ub6g wm-shadow"/><path class="xyr82q5kq"/><path class="j7qc4_bkx"/><path class="e_zj2knjq"/><path class="qu37-hb7o"/><path class="c3uu0bc4i wm-shine"/><path class="dv114zb8r wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:violin"} {...others} />);
}

export default Component;
