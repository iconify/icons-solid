import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xucxamq8d.css';
import '../../css/p/p7k5i1b3v.css';
import '../../css/w/wblv5_9-i.css';
import '../../css/e/ew66z-kur.css';
import '../../css/b/b87brdb0c.css';
import '../../css/c/cc40ff2th.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xucxamq8d"/><path class="p7k5i1b3v"/><path class="wblv5_9-i"/><path class="ew66z-kur"/><path class="b87brdb0c"/><path class="cc40ff2th"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:people-bold"} {...others} />);
}

export default Component;
