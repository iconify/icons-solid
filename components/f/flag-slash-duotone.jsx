import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/frx9eixeb.css';
import '../../css/t/teil2cbhv.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="frx9eixeb"/><path class="teil2cbhv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:flag-slash-duotone"} {...others} />);
}

export default Component;
