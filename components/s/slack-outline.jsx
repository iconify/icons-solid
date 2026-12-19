import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sg1burx1x.css';
import '../../css/r/rifq1ma-c.css';
import '../../css/u/utpwko0gh.css';
import '../../css/c/clzae3bic.css';
import '../../css/n/nk08iibnp.css';
import '../../css/e/eex21-h5k.css';
import '../../css/g/g8pd6jfyg.css';
import '../../css/e/euk2suo1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sg1burx1x"/><path class="rifq1ma-c"/><path class="utpwko0gh"/><path class="clzae3bic"/><path class="nk08iibnp"/><path class="eex21-h5k"/><path class="g8pd6jfyg"/><path class="euk2suo1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slack-outline"} {...others} />);
}

export default Component;
