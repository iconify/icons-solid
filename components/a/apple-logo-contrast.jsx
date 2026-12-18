import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/j/j_mawpt9q.css';
import '../../css/w/w54h-ux-b.css';
import '../../css/p/pws2ougve.css';
import '../../css/w/w4e-7nruw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="j_mawpt9q"/><path class="w54h-ux-b"/></g><path class="pws2ougve"/><path class="w4e-7nruw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:apple-logo-contrast"} {...others} />);
}

export default Component;
