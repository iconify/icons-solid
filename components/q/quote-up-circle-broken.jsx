import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a-_y8pblw.css';
import '../../css/s/s-h2-pbvf.css';
import '../../css/r/r2w8wvbcv.css';
import '../../css/s/s_ahojwqg.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a-_y8pblw"/><path class="s-h2-pbvf"/><path class="r2w8wvbcv"/><path class="s_ahojwqg"/><path class="z-tmt_byv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-up-circle-broken"} {...others} />);
}

export default Component;
