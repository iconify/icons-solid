import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w5s40ku-r.css';
import '../../css/m/m7_lklghd.css';
import '../../css/f/fjhgcxblj.css';
import '../../css/k/kajtctndk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w5s40ku-r"/><path class="m7_lklghd"/><path class="fjhgcxblj"/><path class="kajtctndk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-3-bold"} {...others} />);
}

export default Component;
