import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a5bhd2t3h.css';
import '../../css/o/o1xkpzb8n.css';
import '../../css/b/bb-8a6yku.css';
import '../../css/c/c2ct5cb_j.css';
import '../../css/n/n6c8qh2vq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a5bhd2t3h"/><path class="o1xkpzb8n"/><path class="bb-8a6yku wm-shine"/><path class="c2ct5cb_j wm-k"/><path class="n6c8qh2vq wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:aperture"} {...others} />);
}

export default Component;
