import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x2c96uznl.css';
import '../../css/y/ystjx2bnq.css';
import '../../css/q/qhuelzbcf.css';
import '../../css/a/ax7u60q1e.css';
import '../../css/o/o-wij4pyx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x2c96uznl"/><path class="ystjx2bnq"/><path class="qhuelzbcf"/><path class="ax7u60q1e"/><path class="o-wij4pyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-business-broken"} {...others} />);
}

export default Component;
