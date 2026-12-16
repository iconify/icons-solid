import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kncm1tx0o.css';
import '../../css/e/e8w1qvdhf.css';
import '../../css/a/at7c9zbap.css';
import '../../css/b/bp9e-rbqa.css';
import '../../css/g/g7tecfbpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kncm1tx0o"/><path class="e8w1qvdhf wm-shine"/><path class="at7c9zbap wm-k"/><path class="bp9e-rbqa wm-a"/><path class="g7tecfbpx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:wand-sparkles"} {...others} />);
}

export default Component;
