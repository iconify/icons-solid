import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d2q2i-3pg.css';
import '../../css/d/d9iuge1qs.css';
import '../../css/f/fe2etrbnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d2q2i-3pg"/><path class="d9iuge1qs"/><path class="fe2etrbnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:colorfilter-outline"} {...others} />);
}

export default Component;
