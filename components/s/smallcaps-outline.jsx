import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d8txuysdt.css';
import '../../css/b/bk8vu1bxb.css';
import '../../css/u/u6jvk7b7q.css';
import '../../css/p/pkbqtab1j.css';
import '../../css/y/ycakv6y-e.css';
import '../../css/d/dbdbjt9_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d8txuysdt"/><path class="bk8vu1bxb"/><path class="u6jvk7b7q"/><path class="pkbqtab1j"/><path class="ycakv6y-e"/><path class="dbdbjt9_m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smallcaps-outline"} {...others} />);
}

export default Component;
