import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ozplxzbxc.css';
import '../../css/y/yi0sujq0g.css';
import '../../css/j/jqw-8lb3w.css';
import '../../css/d/dnzly0vws.css';
import '../../css/z/zgw0hvdve.css';
import '../../css/s/sikg4-52q.css';
import '../../css/l/li6hmppkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ozplxzbxc"/><path class="yi0sujq0g"/><path class="jqw-8lb3w"/><path class="dnzly0vws"/><path class="zgw0hvdve"/><path class="sikg4-52q"/><path class="li6hmppkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:data-2-outline"} {...others} />);
}

export default Component;
