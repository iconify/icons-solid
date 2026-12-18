import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n70snbb2l.css';
import '../../css/g/go7fox86l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n70snbb2l"/><path class="go7fox86l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:crossfade"} {...others} />);
}

export default Component;
