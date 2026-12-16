import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zffbq5bgd.css';
import '../../css/h/h1wv8ibzq.css';
import '../../css/v/vimdwrbtz.css';
import '../../css/u/ugweh01dp.css';
import '../../css/u/ul437lbcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="zffbq5bgd"/><path class="h1wv8ibzq wm-k"/><path class="vimdwrbtz wm-a"/><path class="ugweh01dp wm-k"/><path class="ul437lbcf wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:calendar-cog-sketch"} {...others} />);
}

export default Component;
