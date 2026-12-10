import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fsg9jyb8n.css';
import '../../css/a/arq28sd1c.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="fsg9jyb8n"/><path class="arq28sd1c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:violin-duotone"} {...others} />);
}

export default Component;
