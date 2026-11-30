import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z9m5cpbar.css';
import '../../css/a/a28qy_b-w.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/f/f21qdeb7h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z9m5cpbar"/><path class="a28qy_b-w"/><path class="to9rd8bqg"/><path class="f21qdeb7h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clipboard-filled"} {...others} />);
}

export default Component;
