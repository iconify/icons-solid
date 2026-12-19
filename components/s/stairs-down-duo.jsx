import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o9e_zzbki.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cc259hf5x.css';
import '../../css/l/lxptztjln.css';
import '../../css/j/j6n0lpbqj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o9e_zzbki secondary"/><g class="dt0cm9dhy primary"><path class="cc259hf5x"/><path class="lxptztjln"/><path class="j6n0lpbqj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:stairs-down-duo"} {...others} />);
}

export default Component;
