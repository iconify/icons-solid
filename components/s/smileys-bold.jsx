import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zo_gu191m.css';
import '../../css/b/bb2o7pbdt.css';
import '../../css/o/ojde7ib_q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zo_gu191m"/><path class="bb2o7pbdt"/><path class="ojde7ib_q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smileys-bold"} {...others} />);
}

export default Component;
