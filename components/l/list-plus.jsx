import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/q/qglsdwbfm.css';
import '../../css/v/vasg4w-gm.css';
import '../../css/x/x2sfcqbvg.css';
import '../../css/n/n-dhtrytr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zpqeanbke"/><path class="qglsdwbfm"/><path class="vasg4w-gm"/><path class="x2sfcqbvg"/><path class="n-dhtrytr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-plus"} {...others} />);
}

export default Component;
