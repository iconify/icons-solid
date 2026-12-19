import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w74d0s6mk.css';
import '../../css/n/nchx2lred.css';
import '../../css/e/ejisfvdhu.css';
import '../../css/q/q6in70von.css';
import '../../css/t/tocoi2b9p.css';
import '../../css/d/dy8fbfbbj.css';
import '../../css/o/owxzljyqk.css';
import '../../css/g/gr19g7w5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w74d0s6mk"/><path class="nchx2lred"/><path class="ejisfvdhu"/><path class="q6in70von"/><path class="tocoi2b9p"/><path class="dy8fbfbbj"/><path class="owxzljyqk"/><path class="gr19g7w5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scan-barcode-twotone"} {...others} />);
}

export default Component;
