import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z4bbfjxzu.css';
import '../../css/c/c2ci5bq1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z4bbfjxzu"/><path class="c2ci5bq1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mitochondria"} {...others} />);
}

export default Component;
