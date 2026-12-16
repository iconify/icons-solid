import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/s-9ec0avc.css';
import '../../css/j/jbiv11ecv.css';
import '../../css/k/k_rnmovqq.css';
import '../../css/w/wc6hiac1w.css';
import '../../css/f/fnv3m7bmt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="s-9ec0avc wm-shadow"/><path class="jbiv11ecv wm-shadow"/><path class="k_rnmovqq"/><path class="wc6hiac1w"/><path class="fnv3m7bmt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:mic-2"} {...others} />);
}

export default Component;
