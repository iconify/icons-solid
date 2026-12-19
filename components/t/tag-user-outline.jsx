import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gj4oghbtd.css';
import '../../css/g/gj4hxzb4m.css';
import '../../css/r/raw-n8clw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gj4oghbtd"/><path class="gj4hxzb4m"/><path class="raw-n8clw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-user-outline"} {...others} />);
}

export default Component;
