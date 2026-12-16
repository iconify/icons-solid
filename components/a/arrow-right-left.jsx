import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qt6qvmbmj.css';
import '../../css/v/vafj5eblc.css';
import '../../css/c/c3lfy2bvz.css';
import '../../css/r/r1_twtbkq.css';
import '../../css/o/oxopqbbux.css';
import '../../css/i/inb2tq-ox.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="qt6qvmbmj wm-k"/><path class="vafj5eblc wm-k"/><path class="c3lfy2bvz wm-k"/><path class="r1_twtbkq wm-a"/><path class="oxopqbbux wm-a"/><path class="inb2tq-ox wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:arrow-right-left"} {...others} />);
}

export default Component;
