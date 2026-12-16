import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nddmdzz-m.css';
import '../../css/m/mc-fpfbgb.css';
import '../../css/y/yyoy0n5xm.css';
import '../../css/d/d22lz7wtt.css';
import '../../css/x/xyfm4i9nb.css';
import '../../css/h/hhzpzl-9u.css';
import '../../css/f/f6g4ybcxx.css';
import '../../css/t/tabtr5fxl.css';
import '../../css/a/a19rycbjw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nddmdzz-m"/><path class="mc-fpfbgb"/><path class="wm-shine yyoy0n5xm"/><path class="d22lz7wtt wm-k"/><path class="wm-a xyfm4i9nb"/><path class="hhzpzl-9u wm-s"/><path class="f6g4ybcxx"/><path class="tabtr5fxl"/><path class="a19rycbjw wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hot-cocoa"} {...others} />);
}

export default Component;
