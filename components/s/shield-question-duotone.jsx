import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/igvq46z4m.css';
import '../../css/s/s66c6acip.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="igvq46z4m"/><path class="s66c6acip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:shield-question-duotone"} {...others} />);
}

export default Component;
