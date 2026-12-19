import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ixex5vbkg.css';
import '../../css/b/by6cf7b_o.css';
import '../../css/n/n6rvhxnwc.css';
import '../../css/h/haiqryniw.css';
import '../../css/y/ytt8w3biw.css';
import '../../css/k/k98toabrb.css';
import '../../css/s/spdjsccpa.css';
import '../../css/b/b5ssnr83k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ixex5vbkg"/><path class="by6cf7b_o"/><path class="n6rvhxnwc"/><path class="haiqryniw"/></g><path class="ytt8w3biw"/><path class="k98toabrb"/><path class="spdjsccpa"/><path class="b5ssnr83k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-duotone"} {...others} />);
}

export default Component;
