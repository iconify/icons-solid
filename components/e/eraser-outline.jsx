import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vllpqutzj.css';
import '../../css/k/ksrxbw6sx.css';
import '../../css/f/fwbq6acub.css';
import '../../css/u/urhgemu8u.css';
import '../../css/r/rovxitunw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vllpqutzj"/><path class="ksrxbw6sx"/><path class="fwbq6acub"/><path class="urhgemu8u"/><path class="rovxitunw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eraser-outline"} {...others} />);
}

export default Component;
