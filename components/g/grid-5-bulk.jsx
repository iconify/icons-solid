import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jhd2srbij.css';
import '../../css/c/chm_0_mrt.css';
import '../../css/f/fewj1obpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jhd2srbij"/><path class="chm_0_mrt"/><path class="fewj1obpx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-5-bulk"} {...others} />);
}

export default Component;
