import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/r4_1_4dut.css';
import '../../css/y/ypdu48bvw.css';
import '../../css/e/emfhpabec.css';
import '../../css/f/fvj5hqbqf.css';
import '../../css/s/sp0wl-b6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="r4_1_4dut"/><path class="ypdu48bvw"/><path class="emfhpabec"/><path class="fvj5hqbqf"/><path class="sp0wl-b6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stellar-xlm-broken"} {...others} />);
}

export default Component;
