import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bc4449bep.css';
import '../../css/o/ogze2h14d.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/d/dm9erwber.css';
import '../../css/p/pklnps7tv.css';
import '../../css/l/l66__849w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bc4449bep"/><path class="ogze2h14d"/><path class="jftc9fpkx"/><path class="dm9erwber"/><path class="pklnps7tv"/><path class="l66__849w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-round-x-filled"} {...others} />);
}

export default Component;
