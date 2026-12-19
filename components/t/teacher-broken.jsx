import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nch39xb4o.css';
import '../../css/r/re4npcveg.css';
import '../../css/u/u-c5izb7p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nch39xb4o"/><path class="re4npcveg"/><path class="u-c5izb7p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:teacher-broken"} {...others} />);
}

export default Component;
