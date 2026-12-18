import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y6o0v5_td.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y6o0v5_td"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sidebar-menu-solid"} {...others} />);
}

export default Component;
