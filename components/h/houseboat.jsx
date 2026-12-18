import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wz8jvdb5b.css';
import '../../css/u/u-y4ircwe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wz8jvdb5b"/><path class="u-y4ircwe"/><line x1="17.75" x2="17.75" y1="15" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:houseboat"} {...others} />);
}

export default Component;
