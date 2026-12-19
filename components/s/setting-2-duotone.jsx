import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v976vqbai.css';
import '../../css/u/u3q2kh1ju.css';
import '../../css/w/wct289fmd.css';
import '../../css/n/nd1zz-byg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v976vqbai"/><path class="u3q2kh1ju"/></g><path class="wct289fmd"/><path class="nd1zz-byg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-2-duotone"} {...others} />);
}

export default Component;
