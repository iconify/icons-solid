import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sh30oxb2p.css';
import '../../css/h/hx0mqtbov.css';
import '../../css/o/oqmfuhsbk.css';
import '../../css/k/kl-_-hb4f.css';
import '../../css/h/h37d214wf.css';
import '../../css/y/y0a4ax8ef.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sh30oxb2p"/><path class="hx0mqtbov"/><path class="oqmfuhsbk"/><path class="kl-_-hb4f"/><path class="h37d214wf"/><path class="y0a4ax8ef"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-broken"} {...others} />);
}

export default Component;
