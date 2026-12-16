import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/hp2xn2n7l.css';
import '../../css/s/sxkq0ooaf.css';
import '../../css/f/f3nl6of4h.css';
import '../../css/x/xt8uezlge.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="hp2xn2n7l wm-a"/><path class="sxkq0ooaf wm-k"/><path class="f3nl6of4h wm-k"/><path class="wm-deco xt8uezlge"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bring-to-front-blueprint"} {...others} />);
}

export default Component;
