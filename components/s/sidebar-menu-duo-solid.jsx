import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ybnobueqd.css';
import '../../css/i/inxptqqqo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ybnobueqd"/><path clip-rule="evenodd" class="inxptqqqo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sidebar-menu-duo-solid"} {...others} />);
}

export default Component;
