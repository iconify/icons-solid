import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0ylfxpfu.css';
import '../../css/e/ebl99vbei.css';
import '../../css/s/sq7z-7bqy.css';
import '../../css/k/k_57rfk1u.css';
import '../../css/f/fsvgr5bmj.css';
import '../../css/d/dwsd0ibip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u0ylfxpfu"/><path class="ebl99vbei"/><path class="sq7z-7bqy"/><path class="k_57rfk1u"/><path class="fsvgr5bmj"/><path class="dwsd0ibip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:command-square-broken"} {...others} />);
}

export default Component;
