import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/isd0c3b3c.css';
import '../../css/b/b5z_ai9mi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="isd0c3b3c"/><path class="b5z_ai9mi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:briefcase-job-contrast"} {...others} />);
}

export default Component;
