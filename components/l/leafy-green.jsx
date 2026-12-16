import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nn-2hnrhk.css';
import '../../css/o/o15beyboo.css';
import '../../css/p/pfg24xnwk.css';
import '../../css/w/wmqn72ylt.css';
import '../../css/f/f3a3mabzp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nn-2hnrhk"/><path class="o15beyboo wm-shine"/><path class="pfg24xnwk wm-k"/><path class="wm-a wmqn72ylt"/><path class="f3a3mabzp wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:leafy-green"} {...others} />);
}

export default Component;
