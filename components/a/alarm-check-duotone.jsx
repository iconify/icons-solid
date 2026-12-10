import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/elz6kj04d.css';
import '../../css/a/ati1otn1s.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="elz6kj04d"/><path class="ati1otn1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:alarm-check-duotone"} {...others} />);
}

export default Component;
