import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e1nhvobmk.css';
import '../../css/b/b3ohei4sn.css';
import '../../css/o/oipyclrof.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="e1nhvobmk"/><path class="b3ohei4sn"/><path class="oipyclrof"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:de-1x1"} {...others} />);
}

export default Component;
