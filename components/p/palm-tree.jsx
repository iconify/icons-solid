import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1oezetzt.css';
import '../../css/p/pczegcbcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k1oezetzt"/><path class="pczegcbcf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:palm-tree"} {...others} />);
}

export default Component;
