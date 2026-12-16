import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eyu2kacuw.css';
import '../../css/k/k9ei8ccmy.css';
import '../../css/z/zxmiv_o7q.css';
import '../../css/j/jce7csj1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="eyu2kacuw"/><path class="k9ei8ccmy wm-a"/><path class="zxmiv_o7q"/><path class="jce7csj1s wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:flower-2-duo"} {...others} />);
}

export default Component;
