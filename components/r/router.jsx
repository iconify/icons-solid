import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tm4183bhn.css';
import '../../css/w/w65ay8btk.css';
import '../../css/r/ral17bc1j.css';
import '../../css/o/o33jl0bqr.css';
import '../../css/y/yk4-p3bte.css';
import '../../css/k/kq21zbbkj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="tm4183bhn"/><path class="w65ay8btk"/><path class="ral17bc1j"/><path class="o33jl0bqr"/><path class="yk4-p3bte"/><path class="kq21zbbkj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:router"} {...others} />);
}

export default Component;
