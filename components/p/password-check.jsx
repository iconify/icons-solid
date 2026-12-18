import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wgsyi0bys.css';
import '../../css/u/ucyryabub.css';
import '../../css/e/emb0okbzk.css';
import '../../css/l/lzj08ubnr.css';
import '../../css/u/u3uu5ybwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wgsyi0bys"/><path class="ucyryabub"/><path class="emb0okbzk"/><path class="lzj08ubnr"/><path class="u3uu5ybwn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:password-check"} {...others} />);
}

export default Component;
