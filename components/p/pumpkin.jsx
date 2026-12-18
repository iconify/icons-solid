import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bupomks_k.css';
import '../../css/i/i2wl9xbsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bupomks_k"/><path class="i2wl9xbsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pumpkin"} {...others} />);
}

export default Component;
