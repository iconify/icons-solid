import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s-q6e0b1m.css';
import '../../css/b/bykyb7vsz.css';
import '../../css/r/rsa25vbuu.css';
import '../../css/m/mimjlcclx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="s-q6e0b1m"/><path class="bykyb7vsz"/><circle class="rsa25vbuu"/><path class="mimjlcclx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sleepy"} {...others} />);
}

export default Component;
