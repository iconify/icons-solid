import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/b/bqq8mm7dv.css';
import '../../css/n/nvx9_nbky.css';
import '../../css/k/kir5o712t.css';
import '../../css/c/c_egdubri.css';
import '../../css/d/dutuxbc7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="bqq8mm7dv"/><path class="nvx9_nbky"/><path class="kir5o712t"/><path class="c_egdubri"/><path class="dutuxbc7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cigarette-duotone"} {...others} />);
}

export default Component;
