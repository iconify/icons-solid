import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/b/b5k905blu.css';
import '../../css/k/kpzjolb1p.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/y/y02j-ln8m.css';
import '../../css/a/awxf_gb6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="b5k905blu"/><path class="kpzjolb1p"/></g><path class="g7faa2bnd"/><path class="y02j-ln8m"/><path class="awxf_gb6k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-square-duotone"} {...others} />);
}

export default Component;
