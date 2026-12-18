import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjrl4-drf.css';
import '../../css/w/wunbmes0q.css';
import '../../css/g/gvbhcsj1m.css';
import '../../css/t/tj5dw8zbv.css';
import '../../css/k/kdo5k-b5x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vjrl4-drf"/><circle class="wunbmes0q"/><circle class="gvbhcsj1m"/><circle class="tj5dw8zbv"/><circle class="kdo5k-b5x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:palette"} {...others} />);
}

export default Component;
