import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wcquswb9b.css';
import '../../css/p/pmwcfib3j.css';
import '../../css/l/lzdn9eb4f.css';
import '../../css/b/bsethpbpt.css';
import '../../css/l/lhlcvjhlf.css';
import '../../css/c/c_p41-kpc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wcquswb9b"/><path class="pmwcfib3j wm-shine"/><path class="lzdn9eb4f wm-k"/><path class="bsethpbpt wm-k"/><path class="lhlcvjhlf"/><path class="c_p41-kpc wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:alpana"} {...others} />);
}

export default Component;
