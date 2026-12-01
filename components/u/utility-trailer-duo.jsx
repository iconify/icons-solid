import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yxe-y9bkj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kf1fzpb_a.css';
import '../../css/r/re346upjv.css';
import '../../css/r/rzs_e3b6l.css';
import '../../css/x/x50l07xee.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary yxe-y9bkj"/><g class="dt0cm9dhy primary"><path class="kf1fzpb_a"/><path class="re346upjv"/><path class="rzs_e3b6l"/><path class="x50l07xee"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:utility-trailer-duo"} {...others} />);
}

export default Component;
