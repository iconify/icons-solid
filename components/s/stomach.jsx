import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pc1uz2enc.css';
import '../../css/v/v5tbn8b2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pc1uz2enc"/><path class="v5tbn8b2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stomach"} {...others} />);
}

export default Component;
