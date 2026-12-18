import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/b/b-kkkubei.css';
import '../../css/z/z7v6inbxt.css';
import '../../css/n/n-2g1to4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="b-kkkubei"/><path class="z7v6inbxt"/></g><path class="n-2g1to4h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-horizontal-contrast"} {...others} />);
}

export default Component;
