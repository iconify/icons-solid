import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kbcxhobmf.css';
import '../../css/i/i608u_blj.css';
import '../../css/f/fdt-obbsa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kbcxhobmf"/><path class="i608u_blj"/><path class="fdt-obbsa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rotate-right-broken"} {...others} />);
}

export default Component;
