import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iuvgh6bok.css';
import '../../css/s/s6mus4b6t.css';
import '../../css/o/o-ci9h6jr.css';
import '../../css/i/ioaezhcxx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="iuvgh6bok"/><path class="s6mus4b6t"/><path class="o-ci9h6jr"/><path class="ioaezhcxx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-3-outline"} {...others} />);
}

export default Component;
