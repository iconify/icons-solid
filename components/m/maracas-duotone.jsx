import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qhwqoacjj.css';
import '../../css/j/janm92brc.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="qhwqoacjj"/><path class="janm92brc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:maracas-duotone"} {...others} />);
}

export default Component;
