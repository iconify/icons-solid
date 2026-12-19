import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tm5699bmv.css';
import '../../css/s/s1td0uv4t.css';
import '../../css/p/p21jvkcxd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tm5699bmv"/><path class="s1td0uv4t"/><path class="p21jvkcxd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bubble-bulk"} {...others} />);
}

export default Component;
