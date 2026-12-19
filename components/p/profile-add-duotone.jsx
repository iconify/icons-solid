import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hv94wbb5d.css';
import '../../css/o/ocp1bobua.css';
import '../../css/a/a9ubt42be.css';
import '../../css/t/taojsu59k.css';
import '../../css/g/g_qs3p1oo.css';
import '../../css/h/hifrn3yat.css';
import '../../css/l/lj3u-98aj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hv94wbb5d"/><path class="ocp1bobua"/><path class="a9ubt42be"/></g><path class="taojsu59k"/><path class="g_qs3p1oo"/><path class="hifrn3yat"/><path class="lj3u-98aj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-add-duotone"} {...others} />);
}

export default Component;
