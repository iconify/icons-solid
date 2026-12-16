import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/feawvoh-l.css';
import '../../css/j/je-w6gsgh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="feawvoh-l wm-a"/><path class="je-w6gsgh wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:pilcrow"} {...others} />);
}

export default Component;
