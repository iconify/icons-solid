import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aazffkb2f.css';
import '../../css/w/wu38ahk4p.css';
import '../../css/c/c8dx89btv.css';
import '../../css/e/e-fmdcbcy.css';
import '../../css/a/a9zhesbuq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aazffkb2f"/><path class="wu38ahk4p"/><path class="c8dx89btv"/><path class="e-fmdcbcy"/><path class="a9zhesbuq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-pause-twotone"} {...others} />);
}

export default Component;
