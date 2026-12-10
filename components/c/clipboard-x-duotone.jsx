import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m3a_3pb6s.css';
import '../../css/v/v9wmvyfoa.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="m3a_3pb6s"/><path class="v9wmvyfoa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:clipboard-x-duotone"} {...others} />);
}

export default Component;
