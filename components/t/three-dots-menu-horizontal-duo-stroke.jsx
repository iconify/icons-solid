import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/j/j5x8gebnx.css';
import '../../css/k/kt0n7ebdr.css';
import '../../css/i/if3rkuh-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="j5x8gebnx"/><path class="kt0n7ebdr"/></g><path class="if3rkuh-l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:three-dots-menu-horizontal-duo-stroke"} {...others} />);
}

export default Component;
