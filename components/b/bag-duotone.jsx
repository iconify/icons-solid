import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k61ddubva.css';
import '../../css/e/esu8ky7in.css';
import '../../css/p/pktanqbzd.css';
import '../../css/l/lhzvugbax.css';
import '../../css/r/rgca20bue.css';
import '../../css/k/k71sedbwc.css';
import '../../css/g/g_qgpcc2h.css';
import '../../css/s/snugoeayn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k61ddubva"/><path class="esu8ky7in"/></g><path class="pktanqbzd"/><path class="lhzvugbax"/><path class="rgca20bue"/><path class="k71sedbwc"/><path class="g_qgpcc2h"/><path class="snugoeayn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-duotone"} {...others} />);
}

export default Component;
