import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xazm0bcfe.css';
import '../../css/y/yitct_buo.css';
import '../../css/a/at_r8hs9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xazm0bcfe"/><circle class="yitct_buo"/><path class="at_r8hs9a"/><line x1="16" x2="16" y1="8.5" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:kill-switch"} {...others} />);
}

export default Component;
