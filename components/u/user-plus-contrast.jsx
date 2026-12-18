import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/u/urcel6bca.css';
import '../../css/z/zhfa24-yc.css';
import '../../css/b/bjvb6n2no.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="urcel6bca"/><path class="zhfa24-yc"/></g><path class="bjvb6n2no"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-plus-contrast"} {...others} />);
}

export default Component;
