import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xlpj3sb5t.css';
import '../../css/n/nkim8cbjd.css';
import '../../css/x/xh3r_s_oh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wm-k xlpj3sb5t"/><path class="nkim8cbjd wm-a"/><path class="wm-deco xh3r_s_oh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:text-quote"} {...others} />);
}

export default Component;
