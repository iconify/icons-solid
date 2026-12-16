import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/g18inpblj.css';
import '../../css/i/iuqe5z9it.css';
import '../../css/z/zcol67bkk.css';
import '../../css/z/z9y9lab9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="g18inpblj"/><path class="iuqe5z9it wm-k"/><path class="wm-k zcol67bkk"/><path class="wm-a z9y9lab9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rugby-sketch"} {...others} />);
}

export default Component;
