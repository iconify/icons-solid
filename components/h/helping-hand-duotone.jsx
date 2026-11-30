import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dojiw-p_n.css';
import '../../css/b/bycn94b-g.css';
import '../../css/s/sgz-iohkg.css';
import '../../css/j/jg8sybrjx.css';
import '../../css/e/eofw1bchg.css';
import '../../css/w/w-6uynbsl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dojiw-p_n"/><path class="bycn94b-g"/><path class="sgz-iohkg"/><path class="jg8sybrjx"/><path class="eofw1bchg"/><path class="w-6uynbsl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:helping-hand-duotone"} {...others} />);
}

export default Component;
