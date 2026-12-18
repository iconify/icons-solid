import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/ml4qd000w.css';
import '../../css/b/bm7ni20xx.css';
import '../../css/w/w83jouj2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ml4qd000w"/><path class="bm7ni20xx"/><path class="w83jouj2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:database-play"} {...others} />);
}

export default Component;
