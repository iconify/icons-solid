import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nofo97n0p.css';
import '../../css/g/g815fxa4m.css';
import '../../css/e/em9nilnhk.css';
import '../../css/f/flbr1xbds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nofo97n0p"/><circle class="g815fxa4m"/><line x1="12" x2="12" y1="2.75" y2="6.25"/><path class="em9nilnhk"/><path class="flbr1xbds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mosquito"} {...others} />);
}

export default Component;
