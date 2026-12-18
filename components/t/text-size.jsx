import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yo30h1lfo.css';
import '../../css/s/soxx13tls.css';
import '../../css/v/vupgvxbhk.css';
import '../../css/n/n54b6cb0r.css';
import '../../css/k/kl2w6jbhe.css';
import '../../css/u/uwisxvboe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yo30h1lfo"/><path class="soxx13tls"/><path class="vupgvxbhk"/><path class="n54b6cb0r"/><path class="kl2w6jbhe"/><path class="uwisxvboe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-size"} {...others} />);
}

export default Component;
