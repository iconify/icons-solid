import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/m/mi1gi_bal.css';
import '../../css/n/nl9934biv.css';
import '../../css/y/y09-suyil.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/i/i9pl_jbju.css';
import '../../css/m/mc6awqbir.css';
import '../../css/m/m5-ehrb2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="mi1gi_bal"/><path class="nl9934biv"/><path class="y09-suyil"/></g><path class="g7faa2bnd"/><path class="i9pl_jbju"/><path class="mc6awqbir"/><path class="m5-ehrb2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-square-duotone"} {...others} />);
}

export default Component;
