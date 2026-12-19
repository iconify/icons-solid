import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ixex5vbkg.css';
import '../../css/k/kwuq4tb5a.css';
import '../../css/n/n6rvhxnwc.css';
import '../../css/h/haiqryniw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ixex5vbkg"/><path class="kwuq4tb5a"/><path class="n6rvhxnwc"/><path class="haiqryniw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-bulk"} {...others} />);
}

export default Component;
