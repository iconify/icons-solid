import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0s561ses.css';
import '../../css/n/nd87qqb2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="o0s561ses"/><path class="nd87qqb2u"/><line x1="12" x2="12" y1="8" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blueprint"} {...others} />);
}

export default Component;
