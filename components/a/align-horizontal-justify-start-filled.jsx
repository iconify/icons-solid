import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gss4jmb-l.css';
import '../../css/h/h01re3bap.css';
import '../../css/b/b3ltdsnmg.css';
import '../../css/d/dxymttntu.css';
import '../../css/f/fwgmdib4c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gss4jmb-l"/><path class="h01re3bap"/><path class="b3ltdsnmg"/><path class="dxymttntu"/><path class="fwgmdib4c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-horizontal-justify-start-filled"} {...others} />);
}

export default Component;
