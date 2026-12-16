import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/euwefx3pl.css';
import '../../css/t/t8zy07b3j.css';
import '../../css/w/w1f3v9_bs.css';
import '../../css/c/c5dobcb_q.css';
import '../../css/b/bzu3-8frg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="euwefx3pl wm-shadow"/><path class="t8zy07b3j wm-shadow"/><path class="w1f3v9_bs"/><path class="c5dobcb_q"/><path class="bzu3-8frg wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:satellite"} {...others} />);
}

export default Component;
