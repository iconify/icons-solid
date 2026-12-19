import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zriji6bec.css';
import '../../css/c/c6lgnybeu.css';
import '../../css/i/ivkm_8bmy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zriji6bec"/><path class="c6lgnybeu"/><path class="ivkm_8bmy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shuffle-bulk"} {...others} />);
}

export default Component;
