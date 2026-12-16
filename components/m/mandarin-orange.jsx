import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/ozeoptb9e.css';
import '../../css/i/imjz9qboh.css';
import '../../css/o/o-8c5ebzy.css';
import '../../css/g/g74667kjo.css';
import '../../css/l/luzmoe25m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ozeoptb9e"/><path class="imjz9qboh wm-shine"/><path class="o-8c5ebzy wm-k"/><path class="g74667kjo wm-a"/><path class="luzmoe25m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mandarin-orange"} {...others} />);
}

export default Component;
