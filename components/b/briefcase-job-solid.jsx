import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ejf5xccwn.css';
import '../../css/q/qn-1hhb0u.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ejf5xccwn"/><path class="qn-1hhb0u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:briefcase-job-solid"} {...others} />);
}

export default Component;
