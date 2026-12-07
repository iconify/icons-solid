import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q38i42ezp.css';
import '../../css/s/s6qrgwbax.css';
import '../../css/i/it6vv4rkm.css';

const viewBox = {"width":16,"height":16};
const content = `<g clip-path="url(#SVGjfi1Ycck)" class="cuyn6tgcc"><path class="q38i42ezp"/><path clip-rule="evenodd" class="s6qrgwbax"/></g><defs><clipPath id="SVGjfi1Ycck"><path class="it6vv4rkm"/></clipPath></defs>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qlementine-icons:hare-16"} {...others} />);
}

export default Component;
