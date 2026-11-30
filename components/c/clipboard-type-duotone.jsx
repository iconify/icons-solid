import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hcy6nbc6c.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/f/f21qdeb7h.css';
import '../../css/g/gggcltb7w.css';
import '../../css/z/zpfosubjc.css';
import '../../css/a/acx2mjbnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hcy6nbc6c"/><path class="to9rd8bqg"/><path class="to9rd8bqg"/><path class="f21qdeb7h"/><path class="gggcltb7w"/><path class="zpfosubjc"/><path class="acx2mjbnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clipboard-type-duotone"} {...others} />);
}

export default Component;
