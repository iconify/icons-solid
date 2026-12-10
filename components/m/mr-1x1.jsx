import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w37bw-bot.css';
import '../../css/u/uu24dcc0l.css';
import '../../css/f/fqr3e8v6q.css';
import '../../css/s/sfztxg--y.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="w37bw-bot"/><path class="uu24dcc0l"/><path class="fqr3e8v6q"/><path class="sfztxg--y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mr-1x1"} {...others} />);
}

export default Component;
