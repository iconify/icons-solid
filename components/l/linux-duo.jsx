import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jy24-cc2f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/advz55bqi.css';
import '../../css/n/n22oisb3y.css';
import '../../css/a/aw531p6wm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jy24-cc2f secondary"/><g class="dt0cm9dhy primary"><path class="advz55bqi"/><path class="n22oisb3y"/><path class="aw531p6wm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:linux-duo"} {...others} />);
}

export default Component;
