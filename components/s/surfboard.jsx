import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l08ar1jkh.css';
import '../../css/a/aqux63bfc.css';
import '../../css/w/w8g8bi9lt.css';
import '../../css/f/fgazg3bwi.css';
import '../../css/x/xrdhponal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="l08ar1jkh wm-k"/><path class="aqux63bfc wm-k"/><path class="w8g8bi9lt wm-k"/><path class="fgazg3bwi wm-shine"/><path class="wm-a xrdhponal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:surfboard"} {...others} />);
}

export default Component;
