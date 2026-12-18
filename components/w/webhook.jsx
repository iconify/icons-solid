import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aoe6evbes.css';
import '../../css/p/p6it_drah.css';
import '../../css/t/tvj9lpkdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="aoe6evbes"/><path class="p6it_drah"/><path class="tvj9lpkdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:webhook"} {...others} />);
}

export default Component;
