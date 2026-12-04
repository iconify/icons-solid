import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/twovmqb1k.css';
import '../../css/w/w2jrvtpkq.css';
import '../../css/z/zg7i3_fwa.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="twovmqb1k"/><path class="w2jrvtpkq"/><path class="zg7i3_fwa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:peertube"} {...others} />);
}

export default Component;
