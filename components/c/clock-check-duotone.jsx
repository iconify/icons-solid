import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bfgn0bbju.css';
import '../../css/g/g70_zg1-p.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="bfgn0bbju"/><path class="g70_zg1-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:clock-check-duotone"} {...others} />);
}

export default Component;
