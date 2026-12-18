import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pc2swzbxe.css';
import '../../css/w/w30ggbbew.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pc2swzbxe"/><path class="w30ggbbew"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:paint-brush-duo-stroke"} {...others} />);
}

export default Component;
