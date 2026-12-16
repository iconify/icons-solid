import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/x6ls06ukq.css';
import '../../css/f/fzrtzvbaj.css';
import '../../css/q/qh4q4zu5a.css';
import '../../css/x/x1imyrx0h.css';
import '../../css/k/kjgiywbtl.css';
import '../../css/w/w02vgvxia.css';
import '../../css/a/alqlflk7m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="x6ls06ukq"/><path class="fzrtzvbaj"/><path class="qh4q4zu5a wm-shine"/><path class="wm-k x1imyrx0h"/><path class="kjgiywbtl wm-a"/><path class="w02vgvxia"/><path class="alqlflk7m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:fan"} {...others} />);
}

export default Component;
