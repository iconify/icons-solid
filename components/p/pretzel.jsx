import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kg_53vbbu.css';
import '../../css/h/hmr27abjp.css';
import '../../css/y/ye5-3mbtw.css';
import '../../css/l/l02o0kb1s.css';
import '../../css/j/j5eyi845q.css';
import '../../css/j/jxbhryy2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="kg_53vbbu wm-k"/><path class="hmr27abjp wm-k"/><path class="wm-k ye5-3mbtw"/><path class="l02o0kb1s wm-k"/><path class="j5eyi845q wm-shine"/><path class="jxbhryy2y wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:pretzel"} {...others} />);
}

export default Component;
