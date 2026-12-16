import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/okqm3caos.css';
import '../../css/b/bjs4clbia.css';
import '../../css/e/e_i2s8b7k.css';
import '../../css/f/fkvcb4ekb.css';
import '../../css/w/wnveq1bjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="okqm3caos"/><path class="bjs4clbia wm-shine"/><path class="e_i2s8b7k wm-k"/><path class="fkvcb4ekb wm-a"/><path class="wm-deco wnveq1bjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:folder-input"} {...others} />);
}

export default Component;
