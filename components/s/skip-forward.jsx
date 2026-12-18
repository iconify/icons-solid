import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bve_ce7bg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bve_ce7bg"/><line x1="19" x2="19" y1="5" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:skip-forward"} {...others} />);
}

export default Component;
