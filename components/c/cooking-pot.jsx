import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/giy7lbcrz.css';
import '../../css/r/rlshvm9bo.css';
import '../../css/h/hitjorb9v.css';
import '../../css/n/n7s5oibtk.css';
import '../../css/i/iym7pnb1r.css';
import '../../css/c/c2jxb4bii.css';
import '../../css/t/t1npgzbxa.css';
import '../../css/i/i7v_x-bmk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="giy7lbcrz"/><path class="rlshvm9bo"/><path class="hitjorb9v wm-shine"/><path class="n7s5oibtk wm-k"/><path class="iym7pnb1r wm-a"/><path class="c2jxb4bii"/><path class="t1npgzbxa"/><path class="i7v_x-bmk wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cooking-pot"} {...others} />);
}

export default Component;
