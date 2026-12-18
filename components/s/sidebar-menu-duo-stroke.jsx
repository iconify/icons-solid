import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ilo800gct.css';
import '../../css/u/uh-p4sb4z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ilo800gct"/><path class="uh-p4sb4z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sidebar-menu-duo-stroke"} {...others} />);
}

export default Component;
