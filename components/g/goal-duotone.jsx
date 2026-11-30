import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/ghaje4bxc.css';
import '../../css/y/ym4fqw62c.css';
import '../../css/o/ougtkebkh.css';
import '../../css/a/aksbol4aw.css';
import '../../css/e/etipas-ki.css';
import '../../css/j/jftyd1lgo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ghaje4bxc"/><path class="ym4fqw62c"/><path class="ougtkebkh"/><path class="aksbol4aw"/><path class="etipas-ki"/><path class="jftyd1lgo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:goal-duotone"} {...others} />);
}

export default Component;
