import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/dp046eolj.css';
import '../../css/s/sg8-j_0er.css';
import '../../css/a/a_ieo5qfj.css';
import '../../css/s/s7wgc_2cg.css';
import '../../css/l/labqd8w7i.css';
import '../../css/l/lz_tpi4cu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="dp046eolj wm-shadow"/><path class="sg8-j_0er wm-shadow"/><path class="a_ieo5qfj"/><path class="s7wgc_2cg"/><path class="labqd8w7i"/><path class="lz_tpi4cu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:cash-register"} {...others} />);
}

export default Component;
