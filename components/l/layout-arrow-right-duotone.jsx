import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/t/t_v7y5b8c.css';
import '../../css/y/y4f5cjt7t.css';
import '../../css/x/xyj-l9cjp.css';
import '../../css/q/qragurbre.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="t_v7y5b8c"/><path class="y4f5cjt7t"/><path class="xyj-l9cjp"/><path class="qragurbre"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layout-arrow-right-duotone"} {...others} />);
}

export default Component;
