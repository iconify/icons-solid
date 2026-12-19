import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a-_y8pblw.css';
import '../../css/x/xt5ibu-mv.css';
import '../../css/r/r2w8wvbcv.css';
import '../../css/e/e85mrvb0l.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a-_y8pblw"/><path class="xt5ibu-mv"/><path class="r2w8wvbcv"/><path class="e85mrvb0l"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-up-circle"} {...others} />);
}

export default Component;
