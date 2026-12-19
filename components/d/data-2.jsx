import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b0s3b55ni.css';
import '../../css/u/uc2_-_bep.css';
import '../../css/o/oaj56ib0v.css';
import '../../css/h/hootr0bow.css';
import '../../css/t/t3dk5ixpg.css';
import '../../css/v/vck9n5b9x.css';
import '../../css/b/bw3k20ogo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b0s3b55ni"/><path class="uc2_-_bep"/><path class="oaj56ib0v"/><path class="hootr0bow"/><path class="t3dk5ixpg"/><path class="vck9n5b9x"/><path class="bw3k20ogo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:data-2"} {...others} />);
}

export default Component;
