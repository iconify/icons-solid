import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jbc13cctw.css';
import '../../css/m/mi7icob7y.css';
import '../../css/a/ad9gjac4j.css';
import '../../css/m/m6b3a6uli.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jbc13cctw"/><path class="mi7icob7y wm-shine"/><path class="ad9gjac4j wm-k"/><path class="m6b3a6uli wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:baseball"} {...others} />);
}

export default Component;
