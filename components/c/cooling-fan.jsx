import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-ubi_rkq.css';
import '../../css/s/shvec_xgt.css';
import '../../css/p/peiq2hfxm.css';
import '../../css/q/qe0ge2atx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="o-ubi_rkq"/><circle class="shvec_xgt"/><circle class="peiq2hfxm"/><path class="qe0ge2atx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cooling-fan"} {...others} />);
}

export default Component;
