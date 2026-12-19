import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g7dzh7b6e.css';
import '../../css/u/ulv62_cdx.css';
import '../../css/i/i_t4m406p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g7dzh7b6e"/><path class="ulv62_cdx"/><path class="i_t4m406p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-bing-outline"} {...others} />);
}

export default Component;
