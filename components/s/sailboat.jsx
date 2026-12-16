import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dhjw8b08q.css';
import '../../css/u/u092u7bxi.css';
import '../../css/b/b38m3cbmc.css';
import '../../css/o/o1f29_eko.css';
import '../../css/e/e-gsjcw2p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dhjw8b08q"/><path class="u092u7bxi wm-shine"/><path class="b38m3cbmc wm-k"/><path class="o1f29_eko wm-a"/><path class="e-gsjcw2p wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:sailboat"} {...others} />);
}

export default Component;
