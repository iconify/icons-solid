import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v72wjjzip.css';
import '../../css/c/cejvq0oia.css';
import '../../css/r/ry1ugic4a.css';
import '../../css/x/xp8xw5ayc.css';
import '../../css/h/hreqvooko.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="v72wjjzip"/><path class="cejvq0oia"/><path class="ry1ugic4a"/><path class="xp8xw5ayc"/><path class="hreqvooko"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sh-1x1"} {...others} />);
}

export default Component;
