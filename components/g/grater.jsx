import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pj37gt-kp.css';
import '../../css/s/skfo0p17g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pj37gt-kp"/><path class="skfo0p17g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:grater"} {...others} />);
}

export default Component;
