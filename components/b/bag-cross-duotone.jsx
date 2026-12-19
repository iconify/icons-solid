import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k61ddubva.css';
import '../../css/j/jmpmiz2xy.css';
import '../../css/o/o1tt88vff.css';
import '../../css/q/qtgg10b5v.css';
import '../../css/p/pktanqbzd.css';
import '../../css/l/lhzvugbax.css';
import '../../css/r/rgca20bue.css';
import '../../css/s/snugoeayn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k61ddubva"/><path class="jmpmiz2xy"/></g><path class="o1tt88vff"/><path class="qtgg10b5v"/><path class="pktanqbzd"/><path class="lhzvugbax"/><path class="rgca20bue"/><path class="snugoeayn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-cross-duotone"} {...others} />);
}

export default Component;
