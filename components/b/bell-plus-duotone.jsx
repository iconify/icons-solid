import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s1h7jpbuk.css';
import '../../css/g/g980yjypj.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="s1h7jpbuk"/><path class="g980yjypj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:bell-plus-duotone"} {...others} />);
}

export default Component;
