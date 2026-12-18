import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/undxjch9f.css';
import '../../css/v/v-ism6bsv.css';
import '../../css/k/km_dgrbnt.css';
import '../../css/j/j9bg-8bwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="undxjch9f"/><circle class="v-ism6bsv"/><circle class="km_dgrbnt"/><circle class="j9bg-8bwo"/><line x1="10" x2="14" y1="18.25" y2="18.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:remote-control"} {...others} />);
}

export default Component;
