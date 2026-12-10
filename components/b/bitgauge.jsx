import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ijy3s8pjv.css';
import '../../css/s/sfckllbwf.css';
import '../../css/s/sfge0_byh.css';
import '../../css/v/vacu0bbtx.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ijy3s8pjv"/><path class="sfckllbwf"/><path class="sfge0_byh"/><path class="vacu0bbtx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:bitgauge"} {...others} />);
}

export default Component;
