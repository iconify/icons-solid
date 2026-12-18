import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hpp3om-ga.css';
import '../../css/s/s5r-k5fvj.css';
import '../../css/y/y0_bvwban.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="hpp3om-ga"/><path class="s5r-k5fvj"/><line x1="8" x2="16" y1="11" y2="11"/><path class="y0_bvwban"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:keyboard-hide"} {...others} />);
}

export default Component;
