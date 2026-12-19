import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vfvsk8nbi.css';
import '../../css/k/k6rppdbwi.css';
import '../../css/t/tsy2ywbpb.css';
import '../../css/e/e2gcfz0ax.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vfvsk8nbi"/><path class="k6rppdbwi"/><path class="tsy2ywbpb"/><path class="e2gcfz0ax"/><path class="z-tmt_byv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bucket-circle-broken"} {...others} />);
}

export default Component;
