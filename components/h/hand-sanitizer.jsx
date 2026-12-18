import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/utfjfs0bq.css';
import '../../css/k/k5w2_1xfk.css';
import '../../css/b/b15mnbbvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="utfjfs0bq"/><path class="k5w2_1xfk"/><line x1="12" x2="12" y1="7.5" y2="4.25"/><path class="b15mnbbvy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-sanitizer"} {...others} />);
}

export default Component;
