import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z29fcxe0i.css';
import '../../css/b/bog2nvc1a.css';
import '../../css/c/cy8tgzbia.css';
import '../../css/p/pvabxg34q.css';
import '../../css/r/rwqa730lw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z29fcxe0i"/><path class="bog2nvc1a"/><path class="cy8tgzbia"/><path class="pvabxg34q"/><path class="rwqa730lw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dropbox-outline"} {...others} />);
}

export default Component;
