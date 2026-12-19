import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i8rb4ycjk.css';
import '../../css/f/f5ay05zjp.css';
import '../../css/n/noiusnb0d.css';
import '../../css/b/bm_zaqg_k.css';
import '../../css/u/uxpo3do7o.css';
import '../../css/t/t0scqmpcl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="i8rb4ycjk"/><circle class="f5ay05zjp"/><circle class="noiusnb0d"/><path class="bm_zaqg_k"/><rect class="uxpo3do7o"/><path class="t0scqmpcl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:tracking-steps"} {...others} />);
}

export default Component;
