import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jogz11bjw.css';
import '../../css/i/iucwfeb3u.css';
import '../../css/s/spzeeud1z.css';
import '../../css/x/xkaqikb9b.css';
import '../../css/q/qt1343bpo.css';
import '../../css/l/l1b96qb-e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jogz11bjw wm-k"/><path class="iucwfeb3u wm-k"/><path class="spzeeud1z wm-k"/><path class="wm-k xkaqikb9b"/><path class="qt1343bpo wm-a"/><path class="l1b96qb-e wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:fishing-rod"} {...others} />);
}

export default Component;
