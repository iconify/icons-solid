import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aqh2fr-2p.css';
import '../../css/a/axaaj7bru.css';
import '../../css/v/v0fgysb-m.css';
import '../../css/t/ttgjyab4t.css';
import '../../css/c/cr7a6ubfb.css';
import '../../css/t/trb41ybsn.css';
import '../../css/t/tx4j8cbuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aqh2fr-2p"/><path class="axaaj7bru"/><path class="v0fgysb-m"/><path class="ttgjyab4t"/><path class="cr7a6ubfb"/><path class="trb41ybsn"/><path class="tx4j8cbuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-remove"} {...others} />);
}

export default Component;
