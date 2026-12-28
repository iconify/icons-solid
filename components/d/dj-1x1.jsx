import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ozkkc6bte.css';
import '../../css/x/xb1m5tb1m.css';
import '../../css/b/bwnl8ppln.css';
import '../../css/t/th26jibww.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ozkkc6bte"/><path class="xb1m5tb1m"/><path class="bwnl8ppln"/><path class="th26jibww"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:dj-1x1"} {...others} />);
}

export default Component;
