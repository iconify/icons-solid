import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mn71r0jcc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/ma5v54b6u.css';
import '../../css/t/tj34gabzo.css';
import '../../css/p/pgq1odbko.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mn71r0jcc secondary"/><g class="dt0cm9dhy primary"><path class="ma5v54b6u"/><path class="tj34gabzo"/><path class="pgq1odbko"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:cohere-duo"} {...others} />);
}

export default Component;
