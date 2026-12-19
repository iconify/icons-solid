import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pm5na9bei.css';
import '../../css/l/laem-9b3v.css';
import '../../css/t/th9qmlkbb.css';
import '../../css/k/kfnupei0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="pm5na9bei"/><path class="laem-9b3v"/><path class="th9qmlkbb"/><path class="kfnupei0x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeat"} {...others} />);
}

export default Component;
