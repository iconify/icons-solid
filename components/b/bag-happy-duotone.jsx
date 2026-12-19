import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k61ddubva.css';
import '../../css/b/byxl17b0q.css';
import '../../css/z/z049rcb3d.css';
import '../../css/p/pktanqbzd.css';
import '../../css/l/lhzvugbax.css';
import '../../css/r/rgca20bue.css';
import '../../css/s/snugoeayn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k61ddubva"/><path class="byxl17b0q"/></g><path class="z049rcb3d"/><path class="pktanqbzd"/><path class="lhzvugbax"/><path class="rgca20bue"/><path class="snugoeayn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-happy-duotone"} {...others} />);
}

export default Component;
