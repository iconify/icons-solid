import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y3l35tb3y.css';
import '../../css/l/lon7labiu.css';
import '../../css/t/t3rnfb0yq.css';
import '../../css/v/v1zya76yr.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="y3l35tb3y"/><path class="lon7labiu"/><path class="t3rnfb0yq"/><path class="v1zya76yr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cloud-rain"} {...others} />);
}

export default Component;
