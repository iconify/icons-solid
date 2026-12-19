import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b_l_xcc6o.css';
import '../../css/l/l1e99xvwp.css';
import '../../css/d/dimtsbcis.css';
import '../../css/b/bs85xwbeu.css';
import '../../css/m/m1-2h_b1g.css';
import '../../css/f/fxw2ro70c.css';
import '../../css/f/fkggk_n3m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b_l_xcc6o"/><path class="l1e99xvwp"/><path class="dimtsbcis"/></g><path class="bs85xwbeu"/><path class="m1-2h_b1g"/><path class="fxw2ro70c"/><path class="fkggk_n3m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-star-duotone"} {...others} />);
}

export default Component;
