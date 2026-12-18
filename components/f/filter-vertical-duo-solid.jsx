import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xoydju76y.css';
import '../../css/k/knuav3b3a.css';
import '../../css/e/e2ykreb0n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xoydju76y"/><path class="knuav3b3a"/><path class="e2ykreb0n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-vertical-duo-solid"} {...others} />);
}

export default Component;
