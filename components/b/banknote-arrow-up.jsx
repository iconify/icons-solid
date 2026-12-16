import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a7m_07bir.css';
import '../../css/w/w85cbuejr.css';
import '../../css/s/svkbafq6a.css';
import '../../css/a/ak3f9-bfo.css';
import '../../css/k/k265xlbvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a7m_07bir"/><path class="w85cbuejr wm-shine"/><path class="svkbafq6a wm-k"/><path class="ak3f9-bfo wm-a"/><path class="k265xlbvg wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:banknote-arrow-up"} {...others} />);
}

export default Component;
