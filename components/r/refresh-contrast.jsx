import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/d/dpujpmb3k.css';
import '../../css/n/nub4pkb3h.css';
import '../../css/p/p1wnyz0zl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="dpujpmb3k"/><path class="nub4pkb3h"/></g><path class="p1wnyz0zl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:refresh-contrast"} {...others} />);
}

export default Component;
