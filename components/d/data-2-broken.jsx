import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b0s3b55ni.css';
import '../../css/u/uc2_-_bep.css';
import '../../css/o/oaj56ib0v.css';
import '../../css/h/hootr0bow.css';
import '../../css/k/ki1ij_b2i.css';
import '../../css/s/sd1lm57iv.css';
import '../../css/x/xy0or2ljv.css';
import '../../css/b/bw3k20ogo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b0s3b55ni"/><path class="uc2_-_bep"/><path class="oaj56ib0v"/><path class="hootr0bow"/><path class="ki1ij_b2i"/><path class="sd1lm57iv"/><path class="xy0or2ljv"/><path class="bw3k20ogo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:data-2-broken"} {...others} />);
}

export default Component;
