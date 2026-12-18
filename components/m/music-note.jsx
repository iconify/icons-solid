import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v_p5t7bgj.css';
import '../../css/g/gnuwisbti.css';
import '../../css/e/es66z4b7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v_p5t7bgj"/><path class="gnuwisbti"/><path class="es66z4b7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:music-note"} {...others} />);
}

export default Component;
