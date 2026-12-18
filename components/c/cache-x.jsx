import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zm5nlnore.css';
import '../../css/x/x3hnvyrmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zm5nlnore"/><path class="x3hnvyrmc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cache-x"} {...others} />);
}

export default Component;
