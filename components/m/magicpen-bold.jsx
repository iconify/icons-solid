import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/di1u6hbde.css';
import '../../css/d/dqkqxnb_a.css';
import '../../css/p/pmcvdl5se.css';
import '../../css/w/w6rgpnh7s.css';
import '../../css/l/lah-1bczj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="di1u6hbde"/><path class="dqkqxnb_a"/><path class="pmcvdl5se"/><path class="w6rgpnh7s"/><path class="lah-1bczj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:magicpen-bold"} {...others} />);
}

export default Component;
