import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wrk-3y5mj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z8gpe4orv.css';
import '../../css/j/jje-v2b5l.css';
import '../../css/a/afwstzpnz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary wrk-3y5mj"/><g class="dt0cm9dhy primary"><path class="z8gpe4orv"/><path class="jje-v2b5l"/><path class="afwstzpnz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:deepseek-duo"} {...others} />);
}

export default Component;
