import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rgr9d4bfg.css';
import '../../css/t/tapschbct.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rgr9d4bfg"/><path class="tapschbct"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:notification-bell-off-solid"} {...others} />);
}

export default Component;
