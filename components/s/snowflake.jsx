import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/k/k0kr81bhf.css';
import '../../css/e/et_nfhv1l.css';
import '../../css/t/tjr2ydbtk.css';
import '../../css/z/z6_3qfv7z.css';
import '../../css/m/msxzeoa4w.css';
import '../../css/m/mzrk0bb1q.css';
import '../../css/h/h97571bsn.css';
import '../../css/j/jszo4-rcg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dxon-mtqm"/><path class="k0kr81bhf"/><path class="et_nfhv1l"/><path class="tjr2ydbtk"/><path class="z6_3qfv7z"/><path class="msxzeoa4w"/><path class="mzrk0bb1q"/><path class="h97571bsn"/><path class="jszo4-rcg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:snowflake"} {...others} />);
}

export default Component;
