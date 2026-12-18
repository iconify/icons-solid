import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pq_-zd4kk.css';
import '../../css/i/iwovs3gik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pq_-zd4kk"/><path class="iwovs3gik"/><line x1="12" x2="6.5" y1="16" y2="17.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sundial"} {...others} />);
}

export default Component;
