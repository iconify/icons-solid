import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu17dac9b.css';
import '../../css/d/dsp5x4bdt.css';
import '../../css/k/k_0ky-x3h.css';
import '../../css/p/pmt5232hc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="uu17dac9b"/><path class="dsp5x4bdt"/><path class="k_0ky-x3h"/><path class="pmt5232hc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-text-2-twotone"} {...others} />);
}

export default Component;
