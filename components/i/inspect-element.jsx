import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycx59achs.css';
import '../../css/c/c7a463b4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ycx59achs"/><path class="c7a463b4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:inspect-element"} {...others} />);
}

export default Component;
