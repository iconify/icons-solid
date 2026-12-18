import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l2ivgwf-r.css';
import '../../css/y/y1v_rbvae.css';
import '../../css/i/iaqizub0s.css';
import '../../css/q/ql87hzzvg.css';
import '../../css/p/pg8gd574r.css';
import '../../css/o/o9sqtvejp.css';
import '../../css/w/wtmojxfbv.css';
import '../../css/h/htgjzz6wi.css';
import '../../css/n/nn-odzb7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l2ivgwf-r"/><path class="y1v_rbvae"/><path class="iaqizub0s"/><path class="ql87hzzvg"/><path class="pg8gd574r"/><path class="o9sqtvejp"/><path class="wtmojxfbv"/><path class="htgjzz6wi"/><path class="nn-odzb7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:projector"} {...others} />);
}

export default Component;
