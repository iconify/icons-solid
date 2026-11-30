import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cmgz3j4ee.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cmgz3j4ee"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:html5-logo"} {...others} />);
}

export default Component;
