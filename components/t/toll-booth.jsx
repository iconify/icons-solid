import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hh9oxfb2q.css';
import '../../css/s/stdkt8biu.css';
import '../../css/d/dy1tjngbg.css';
import '../../css/o/obix-tbks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="hh9oxfb2q"/><path class="stdkt8biu"/><rect class="dy1tjngbg"/><rect class="obix-tbks"/><line x1="14.25" x2="14.25" y1="13" y2="16"/><line x1="17.75" x2="17.75" y1="13" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toll-booth"} {...others} />);
}

export default Component;
