import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/v-p6_sbhk.css';
import '../../css/j/jwsae5bjh.css';
import '../../css/b/bq4hfqbvh.css';
import '../../css/j/jjejchbem.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="v-p6_sbhk wm-k"/><path class="jwsae5bjh wm-a"/><path class="bq4hfqbvh wm-k"/><path class="jjejchbem wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lamp-ceiling-sketch"} {...others} />);
}

export default Component;
