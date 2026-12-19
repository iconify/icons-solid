import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mt_2fh6gf.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/g/gskxdgb5q.css';
import '../../css/r/r9zi9fbos.css';
import '../../css/p/pm1j0tufa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mt_2fh6gf"/><path class="hlu85ipeu"/><path class="gskxdgb5q"/><path class="r9zi9fbos"/><path class="pm1j0tufa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-pause-outline"} {...others} />);
}

export default Component;
