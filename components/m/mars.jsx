import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/btolhcbkj.css';
import '../../css/k/ka4qaj8fq.css';
import '../../css/z/zbo-xpbkp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="btolhcbkj"/><path class="ka4qaj8fq"/><path class="zbo-xpbkp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mars"} {...others} />);
}

export default Component;
