import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aoe6evbes.css';
import '../../css/n/nxb-_234t.css';
import '../../css/t/tvj9lpkdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="aoe6evbes"/><path class="nxb-_234t"/><path class="tvj9lpkdj"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:webhook-off"} {...others} />);
}

export default Component;
