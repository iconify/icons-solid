import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/srt2_6dmx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="srt2_6dmx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:volvo-alt"} {...others} />);
}

export default Component;
