import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eyriyfrim.css';
import '../../css/j/jva8hdbzs.css';
import '../../css/t/t4ax31p5w.css';
import '../../css/i/iz2l7obfm.css';
import '../../css/d/d_hux8b0e.css';
import '../../css/v/v_f89zb-m.css';
import '../../css/c/c4khiwgvb.css';
import '../../css/l/lk1h5uboh.css';
import '../../css/o/om7bxobad.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="eyriyfrim"/><path class="jva8hdbzs"/><path class="t4ax31p5w"/><path class="iz2l7obfm"/><path class="d_hux8b0e"/><path class="v_f89zb-m"/><path class="c4khiwgvb"/><path class="lk1h5uboh"/><path class="om7bxobad"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:theater"} {...others} />);
}

export default Component;
