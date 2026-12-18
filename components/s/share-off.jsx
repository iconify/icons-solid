import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywfc_z2mj.css';
import '../../css/q/qhaqcg_2b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ywfc_z2mj"/><path class="qhaqcg_2b"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:share-off"} {...others} />);
}

export default Component;
