import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hcoya1buv.css';
import '../../css/a/ao3yk8w0k.css';
import '../../css/w/wsh0x2b7a.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="hcoya1buv"/><path class="ao3yk8w0k"/><path class="wsh0x2b7a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:yata-light"} {...others} />);
}

export default Component;
