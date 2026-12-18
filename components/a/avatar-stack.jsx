import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdv6q2bda.css';
import '../../css/u/ui_tkl59u.css';
import '../../css/i/i_ott48zm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="vdv6q2bda"/><circle class="ui_tkl59u"/><path class="i_ott48zm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:avatar-stack"} {...others} />);
}

export default Component;
