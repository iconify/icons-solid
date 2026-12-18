import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/txer5-7hp.css';
import '../../css/a/al0xo0bit.css';
import '../../css/l/lm_hfubcv.css';
import '../../css/h/hs-og91hb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="txer5-7hp"/><path class="al0xo0bit"/><path class="lm_hfubcv"/><path class="hs-og91hb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:flower"} {...others} />);
}

export default Component;
