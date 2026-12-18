import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/btfs9t5yz.css';
import '../../css/k/kluts0boh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="btfs9t5yz"/><path class="kluts0boh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mallet"} {...others} />);
}

export default Component;
