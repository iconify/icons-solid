import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yxbf8bcul.css';
import '../../css/a/art4w1h5l.css';
import '../../css/v/vrt0snbay.css';
import '../../css/e/erl66-z4k.css';
import '../../css/h/hjnbe2b-e.css';
import '../../css/j/jk1flcb-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yxbf8bcul"/><path class="art4w1h5l"/><path class="vrt0snbay"/><path class="erl66-z4k"/><path class="hjnbe2b-e"/><path class="jk1flcb-m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-no-axes-column-duotone"} {...others} />);
}

export default Component;
