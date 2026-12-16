import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j8knk2bno.css';
import '../../css/p/pz8-p4bsv.css';
import '../../css/s/s_u803b6t.css';
import '../../css/c/c49bdlanj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="j8knk2bno"/><path class="pz8-p4bsv wm-shine"/><path class="s_u803b6t wm-k"/><path class="c49bdlanj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:grid-3x3"} {...others} />);
}

export default Component;
