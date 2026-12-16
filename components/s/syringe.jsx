import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/z7bbc9kan.css';
import '../../css/g/g7pfdfbzq.css';
import '../../css/b/bwayknbgt.css';
import '../../css/n/nckzetbjj.css';
import '../../css/s/s1vtn9bnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="z7bbc9kan"/><path class="g7pfdfbzq wm-shine"/><path class="bwayknbgt wm-k"/><path class="nckzetbjj wm-a"/><path class="s1vtn9bnk wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:syringe"} {...others} />);
}

export default Component;
