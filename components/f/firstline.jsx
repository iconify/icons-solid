import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rirfmy_4g.css';
import '../../css/h/hpmezjiwm.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/q/q9be_p_mu.css';
import '../../css/l/l0a7r7bqe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rirfmy_4g"/><path class="hpmezjiwm"/><path class="fedpg_vtg"/><path class="q9be_p_mu"/><path class="l0a7r7bqe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:firstline"} {...others} />);
}

export default Component;
