import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/f9bkr9b0d.css';
import '../../css/k/kn21p-bsc.css';
import '../../css/g/gix_pdnuz.css';
import '../../css/u/ux08l-2fl.css';
import '../../css/k/k_985tgns.css';
import '../../css/o/o8bxjhbvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="f9bkr9b0d"/><path class="kn21p-bsc"/><path class="gix_pdnuz wm-shine"/><path class="ux08l-2fl wm-k"/><path class="k_985tgns wm-a"/><path class="o8bxjhbvh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-fox"} {...others} />);
}

export default Component;
