import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vj-7lcbqf.css';
import '../../css/b/buuliwbmt.css';
import '../../css/p/pflzjj0hj.css';
import '../../css/y/ys3ui4bef.css';
import '../../css/o/odv2fce2q.css';
import '../../css/q/qb-vtac7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vj-7lcbqf wm-k"/><path class="buuliwbmt wm-k"/><path class="pflzjj0hj wm-k"/><path class="wm-a ys3ui4bef"/><path class="odv2fce2q wm-a"/><path class="qb-vtac7g wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:list-collapse"} {...others} />);
}

export default Component;
