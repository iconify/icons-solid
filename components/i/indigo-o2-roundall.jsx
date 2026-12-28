import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cgdf4uk0s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cgdf4uk0s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:indigo-o2-roundall"} {...others} />);
}

export default Component;
