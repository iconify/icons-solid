import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/c/cgez51bru.css';
import '../../css/q/qha2xmbob.css';
import '../../css/q/qtoj5ih5j.css';
import '../../css/c/cygwotbhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="cgez51bru"/><path class="qha2xmbob"/><path class="qtoj5ih5j"/><path class="cygwotbhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-1-broken"} {...others} />);
}

export default Component;
