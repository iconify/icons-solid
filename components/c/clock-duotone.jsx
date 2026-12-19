import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/nrbydnbvg.css';
import '../../css/q/qjdf7b4an.css';
import '../../css/j/jpydzubhy.css';
import '../../css/g/g3i0nxcqn.css';
import '../../css/g/gtsbgdbxc.css';
import '../../css/b/bz8o6mb0f.css';
import '../../css/c/ca1_gdc1v.css';
import '../../css/p/pgfjk0imk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="nrbydnbvg"/><path class="qjdf7b4an"/><path class="jpydzubhy"/><path class="g3i0nxcqn"/></g><path class="gtsbgdbxc"/><path class="bz8o6mb0f"/><path class="ca1_gdc1v"/><path class="pgfjk0imk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clock-duotone"} {...others} />);
}

export default Component;
