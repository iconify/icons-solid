import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mrwn-jbjf.css';
import '../../css/n/nb83adckh.css';
import '../../css/g/g5ajq46_u.css';
import '../../css/d/d049wuh6f.css';
import '../../css/d/d2ep9obfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="mrwn-jbjf wm-shadow"/><path class="nb83adckh wm-shadow"/><path class="g5ajq46_u"/><path class="d049wuh6f"/><path class="d2ep9obfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:hand-coins"} {...others} />);
}

export default Component;
