import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/k1o0ntb_p.css';
import '../../css/a/an5zburjk.css';
import '../../css/c/cfr9h4brg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGiJG8Ee4Q" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="k1o0ntb_p"/></mask></defs><g mask="url(#SVGiJG8Ee4Q)"><path class="an5zburjk"/></g><path class="cfr9h4brg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ice-cream"} {...others} />);
}

export default Component;
