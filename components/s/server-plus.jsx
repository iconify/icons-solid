import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gco_p1nnq.css';
import '../../css/m/mwya3nh-i.css';
import '../../css/k/ko6kz5s8z.css';
import '../../css/b/b1-9sk1na.css';
import '../../css/l/lqsz7pvvp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="gco_p1nnq"/><path class="mwya3nh-i"/><path class="ko6kz5s8z"/><path class="b1-9sk1na"/><path class="lqsz7pvvp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:server-plus"} {...others} />);
}

export default Component;
