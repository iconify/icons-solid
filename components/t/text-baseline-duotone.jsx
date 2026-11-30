import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q3otzgb2m.css';
import '../../css/s/soqfvtbbl.css';
import '../../css/y/y9ht28bha.css';
import '../../css/o/oifr9zbpt.css';
import '../../css/z/zokbcebgd.css';
import '../../css/l/l0v-b4kbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q3otzgb2m"/><path class="soqfvtbbl"/><path class="y9ht28bha"/><path class="oifr9zbpt"/><path class="zokbcebgd"/><path class="l0v-b4kbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:text-baseline-duotone"} {...others} />);
}

export default Component;
