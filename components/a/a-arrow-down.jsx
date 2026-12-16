import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cygf_7btp.css';
import '../../css/j/jx1lq4bxc.css';
import '../../css/j/jm--nwn9y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cygf_7btp wm-k"/><path class="jx1lq4bxc wm-a"/><path class="jm--nwn9y wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:a-arrow-down"} {...others} />);
}

export default Component;
