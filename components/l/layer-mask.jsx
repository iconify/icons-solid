import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t70helzpb.css';
import '../../css/c/c-0lzgb4j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t70helzpb"/><path class="c-0lzgb4j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:layer-mask"} {...others} />);
}

export default Component;
