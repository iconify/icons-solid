import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/q/qk3ugxs-a.css';
import '../../css/o/o_rrqf62o.css';
import '../../css/a/a17sg2t2z.css';
import '../../css/h/hjqjf6b9h.css';
import '../../css/k/k1-a2bbso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="qk3ugxs-a wm-shadow"/><path class="o_rrqf62o"/><path class="a17sg2t2z"/><path class="hjqjf6b9h"/><path class="k1-a2bbso wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:bluetooth-connected"} {...others} />);
}

export default Component;
