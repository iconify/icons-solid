import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nsihuibza.css';
import '../../css/f/f5nth0vqn.css';
import '../../css/r/r0-9-kben.css';
import '../../css/c/ck_mnvb2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nsihuibza"/><line x1="2.5" x2="11.25" y1="17" y2="17"/><rect class="f5nth0vqn"/><circle class="r0-9-kben"/><circle class="ck_mnvb2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:active-sessions"} {...others} />);
}

export default Component;
