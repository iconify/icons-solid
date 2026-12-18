import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yicd6nb6n.css';
import '../../css/c/cw0nzy8oz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4" x2="20" y1="5.5" y2="5.5"/><path class="yicd6nb6n"/><path class="cw0nzy8oz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:line-break"} {...others} />);
}

export default Component;
