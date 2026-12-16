import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cp8i6abby.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ysn0h5qlw.css';
import '../../css/w/wihelwely.css';
import '../../css/l/l_7jtiuty.css';
import '../../css/o/ohbz16bjq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cp8i6abby secondary"/><g class="dt0cm9dhy primary"><path class="ysn0h5qlw"/><path class="wihelwely"/><path class="l_7jtiuty"/><path class="ohbz16bjq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:calendar-record-duo"} {...others} />);
}

export default Component;
