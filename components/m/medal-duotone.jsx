import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/z/zsxzjmzrl.css';
import '../../css/o/oq10xbt8x.css';
import '../../css/m/mh0bc12ij.css';
import '../../css/z/zvg3vyivl.css';
import '../../css/y/yc1n9ns-t.css';
import '../../css/h/hieh39bht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="zsxzjmzrl"/><path class="oq10xbt8x"/><path class="mh0bc12ij"/><path class="zvg3vyivl"/><path class="yc1n9ns-t"/><path class="hieh39bht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:medal-duotone"} {...others} />);
}

export default Component;
