import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c97ou1buv.css';
import '../../css/a/ax0y5yb0y.css';
import '../../css/e/ekpv52oqp.css';
import '../../css/z/zgs4a_b1f.css';
import '../../css/b/bs15dibot.css';
import '../../css/a/a10_tg9dy.css';
import '../../css/i/ivc0p9bus.css';
import '../../css/h/hfx4_ub0e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c97ou1buv"/><path class="ax0y5yb0y"/><path class="ax0y5yb0y"/><path class="ekpv52oqp"/><path class="zgs4a_b1f"/><path class="bs15dibot"/><path class="a10_tg9dy"/><path class="ivc0p9bus"/><path class="hfx4_ub0e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chess-rook-duotone"} {...others} />);
}

export default Component;
