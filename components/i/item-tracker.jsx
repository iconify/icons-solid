import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dj7qlgt8a.css';
import '../../css/m/m8nbw6b_v.css';
import '../../css/t/t3cq-6bmu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="dj7qlgt8a"/><circle class="m8nbw6b_v"/><path class="t3cq-6bmu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:item-tracker"} {...others} />);
}

export default Component;
