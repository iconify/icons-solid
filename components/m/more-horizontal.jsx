import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/udjc14p8n.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/z/zcwz-nomc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="udjc14p8n"/><circle class="k5cuun4bu"/><circle class="zcwz-nomc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:more-horizontal"} {...others} />);
}

export default Component;
