import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/s/s9-ocmbax.css';
import '../../css/w/wtr_xnb1d.css';
import '../../css/a/a_qo3pbya.css';
import '../../css/r/rijsq5vmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="s9-ocmbax"/><path class="wtr_xnb1d"/><path class="a_qo3pbya"/><path class="rijsq5vmm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sort-horizontal-circle"} {...others} />);
}

export default Component;
