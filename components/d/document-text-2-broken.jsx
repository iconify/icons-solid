import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/f519jndqv.css';
import '../../css/u/ur4hvhm8g.css';
import '../../css/a/a8wk8_btb.css';
import '../../css/n/n4fpe_2_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="f519jndqv"/><path class="ur4hvhm8g"/><path class="a8wk8_btb"/><path class="n4fpe_2_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-text-2-broken"} {...others} />);
}

export default Component;
