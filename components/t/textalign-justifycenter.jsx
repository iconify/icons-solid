import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9j156bja.css';
import '../../css/v/v3dl4wbol.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/q/q9be_p_mu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f9j156bja"/><path class="v3dl4wbol"/><path class="fedpg_vtg"/><path class="q9be_p_mu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifycenter"} {...others} />);
}

export default Component;
