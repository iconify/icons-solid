import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qg2nq_bph.css';
import '../../css/z/z0luo7bnw.css';
import '../../css/k/kb1ol9bjn.css';
import '../../css/l/luw20wz0m.css';
import '../../css/x/x33v1vb1e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="qg2nq_bph wm-shadow"/><path class="wm-shadow z0luo7bnw"/><path class="kb1ol9bjn"/><path class="luw20wz0m"/><path class="x33v1vb1e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:skull"} {...others} />);
}

export default Component;
