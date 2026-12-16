import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wd8yg6brg.css';
import '../../css/b/b82opyb1o.css';
import '../../css/x/xq623ibgp.css';
import '../../css/x/xxhy4fpzo.css';
import '../../css/y/y2p69jbbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wd8yg6brg"/><path class="b82opyb1o wm-shine"/><path class="wm-k xq623ibgp"/><path class="wm-a xxhy4fpzo"/><path class="wm-s y2p69jbbs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:printer-check"} {...others} />);
}

export default Component;
