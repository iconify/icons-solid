import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/l/lb-aoir-c.css';
import '../../css/p/p8wmj2bct.css';
import '../../css/s/s-5cm5t4w.css';
import '../../css/j/ja7qjspfz.css';
import '../../css/k/k1mceac4v.css';
import '../../css/g/gyrh34b9h.css';
import '../../css/w/w47-mzbio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="lb-aoir-c"/><path class="p8wmj2bct"/><path class="s-5cm5t4w"/><path class="ja7qjspfz"/><path class="k1mceac4v"/><path class="gyrh34b9h"/><path class="w47-mzbio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cart-plus-duotone"} {...others} />);
}

export default Component;
