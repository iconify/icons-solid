import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/npexi2b6w.css';
import '../../css/a/atsg96b-x.css';
import '../../css/j/j9ykipbiv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="npexi2b6w"/><path class="atsg96b-x"/><path class="j9ykipbiv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tick-circle-broken"} {...others} />);
}

export default Component;
