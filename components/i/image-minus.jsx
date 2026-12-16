import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fqdt6h6bs.css';
import '../../css/s/s4qsgdqdy.css';
import '../../css/n/n9-hux23b.css';
import '../../css/a/a1bfjbc6m.css';
import '../../css/d/dwcwuib6n.css';
import '../../css/m/mop9pceok.css';
import '../../css/w/w-5at4b7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fqdt6h6bs"/><path class="s4qsgdqdy"/><path class="n9-hux23b wm-s"/><path class="a1bfjbc6m wm-shine"/><path class="dwcwuib6n wm-k"/><path class="mop9pceok wm-a"/><path class="w-5at4b7e wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:image-minus"} {...others} />);
}

export default Component;
