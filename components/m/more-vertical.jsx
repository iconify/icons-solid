import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j4_cfnb-t.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/j/j-aosiyce.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j4_cfnb-t"/><path class="iphwh6h1s"/><path class="j-aosiyce"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:more-vertical"} {...others} />);
}

export default Component;
