import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/j/jrvrb6xtg.css';
import '../../css/z/zqmigyeqs.css';
import '../../css/p/pt-3kkb2k.css';
import '../../css/l/lyh8c17jd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="jrvrb6xtg"/><path class="zqmigyeqs"/><path class="pt-3kkb2k"/><path class="lyh8c17jd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:anchor-duotone"} {...others} />);
}

export default Component;
