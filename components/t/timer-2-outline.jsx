import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x7u4zea6h.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/g/gskxdgb5q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x7u4zea6h"/><path class="hlu85ipeu"/><path class="gskxdgb5q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-2-outline"} {...others} />);
}

export default Component;
