import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/otjkk3bkk.css';
import '../../css/u/uyyj_dkkx.css';
import '../../css/e/e3vjsfp6p.css';
import '../../css/b/brx0u2igs.css';
import '../../css/r/r-5ep7bmy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="otjkk3bkk wm-k"/><path class="uyyj_dkkx wm-k"/><path class="e3vjsfp6p wm-k"/><path class="brx0u2igs wm-a"/><path class="r-5ep7bmy wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lasso-sketch"} {...others} />);
}

export default Component;
