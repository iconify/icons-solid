import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mvjf2ebxj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mvjf2ebxj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:appsignal-logo"} {...others} />);
}

export default Component;
