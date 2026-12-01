import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dp1_9qw9n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dp1_9qw9n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:rosette-number-2-filled"} {...others} />);
}

export default Component;
