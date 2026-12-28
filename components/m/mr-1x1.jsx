import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w37bw-bot.css';
import '../../css/m/m6p817d7y.css';
import '../../css/o/o4kwxfbco.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="w37bw-bot"/><path class="m6p817d7y"/><path class="o4kwxfbco"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mr-1x1"} {...others} />);
}

export default Component;
