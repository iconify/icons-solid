import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j3f0rtbml.css';
import '../../css/l/lbfelubyg.css';
import '../../css/b/b849-rb4p.css';
import '../../css/r/r1o_o7-oo.css';
import '../../css/j/jh33iubtu.css';
import '../../css/d/dii2h1b3s.css';
import '../../css/j/j1a2c8bwj.css';
import '../../css/d/dhjxaem7f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j3f0rtbml"/><path class="lbfelubyg"/><path class="b849-rb4p"/><path class="r1o_o7-oo"/><path class="jh33iubtu"/><path class="dii2h1b3s"/><path class="j1a2c8bwj"/><path class="dhjxaem7f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:font-size-up-duotone"} {...others} />);
}

export default Component;
