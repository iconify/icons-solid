import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/ttp9w1b0r.css';
import '../../css/f/fc5h4wbrq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ttp9w1b0r wm-k"/><path class="fc5h4wbrq wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:hand-metal"} {...others} />);
}

export default Component;
