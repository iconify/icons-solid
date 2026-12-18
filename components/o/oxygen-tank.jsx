import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c_yk7pb1d.css';
import '../../css/v/v79p8cc4g.css';
import '../../css/u/uear7z4bj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c_yk7pb1d"/><path class="v79p8cc4g"/><circle class="uear7z4bj"/><line x1="6.5" x2="15.5" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:oxygen-tank"} {...others} />);
}

export default Component;
