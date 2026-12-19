import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aqh2fr-2p.css';
import '../../css/y/ybl81cbaw.css';
import '../../css/v/v0fgysb-m.css';
import '../../css/t/ttgjyab4t.css';
import '../../css/n/njrzk1b7i.css';
import '../../css/b/bfq2h4b0k.css';
import '../../css/t/trb41ybsn.css';
import '../../css/t/tx4j8cbuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aqh2fr-2p"/><path class="ybl81cbaw"/><path class="v0fgysb-m"/><path class="ttgjyab4t"/><path class="njrzk1b7i"/><path class="bfq2h4b0k"/><path class="trb41ybsn"/><path class="tx4j8cbuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-remove-broken"} {...others} />);
}

export default Component;
