import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ixztb4buo.css';
import '../../css/b/bi0rzibyx.css';
import '../../css/i/ieh1o0bgc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ixztb4buo"/><circle class="bi0rzibyx"/><line x1="3" x2="7.75" y1="3" y2="7.75"/><path class="ieh1o0bgc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cash-in"} {...others} />);
}

export default Component;
