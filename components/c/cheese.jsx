import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j-vu-xbht.css';
import '../../css/v/vlyo7bcpg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j-vu-xbht"/><line x1="3" x2="21" y1="10.5" y2="10.5"/><circle class="vlyo7bcpg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cheese"} {...others} />);
}

export default Component;
