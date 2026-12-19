import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j24eqbthi.css';
import '../../css/l/lgyen-bjj.css';
import '../../css/c/cpe3uybix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j24eqbthi"/><path class="lgyen-bjj"/><path class="cpe3uybix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-bulk"} {...others} />);
}

export default Component;
