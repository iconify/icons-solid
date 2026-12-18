import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1ayz1bgy.css';
import '../../css/r/rjgc-lbwq.css';
import '../../css/g/g7sc5jbat.css';
import '../../css/w/w1_yb-lpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="b1ayz1bgy"/><line x1="4" x2="16" y1="7.5" y2="7.5"/><path class="rjgc-lbwq"/><circle class="g7sc5jbat"/><path class="w1_yb-lpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:french-press"} {...others} />);
}

export default Component;
