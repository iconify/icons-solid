import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xyob15ncd.css';
import '../../css/w/wlaz_3oqk.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="xyob15ncd"/><path class="wlaz_3oqk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:freellmapi-dark"} {...others} />);
}

export default Component;
