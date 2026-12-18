import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eu-rtcctz.css';
import '../../css/t/t2zpj6qjf.css';
import '../../css/o/o5zu_m1od.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eu-rtcctz"/><line x1="12" x2="12" y1="11.25" y2="14.5"/><rect class="t2zpj6qjf"/><path class="o5zu_m1od"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flower-pot"} {...others} />);
}

export default Component;
