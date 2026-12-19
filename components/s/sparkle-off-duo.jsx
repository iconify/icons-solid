import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kt9w2ci5j.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fpy888b7f.css';
import '../../css/q/qjzyurbpi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kt9w2ci5j secondary"/><g class="dt0cm9dhy primary"><path class="fpy888b7f"/><path class="qjzyurbpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:sparkle-off-duo"} {...others} />);
}

export default Component;
