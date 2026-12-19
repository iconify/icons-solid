import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hrj-_jxvv.css';
import '../../css/p/pga01nzer.css';
import '../../css/l/l7bia5acn.css';
import '../../css/k/kezfg980g.css';
import '../../css/r/rs9qrdbuf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hrj-_jxvv"/><path class="pga01nzer"/><path class="l7bia5acn"/><path class="kezfg980g"/><path class="rs9qrdbuf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pharagraphspacing"} {...others} />);
}

export default Component;
