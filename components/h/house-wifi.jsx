import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/rt5xu8bbf.css';
import '../../css/a/auzcxabld.css';
import '../../css/p/pfkjxcc-f.css';
import '../../css/m/mw092kb4t.css';
import '../../css/e/eqh-51n9p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="rt5xu8bbf"/><path class="auzcxabld"/><path class="pfkjxcc-f"/><path class="mw092kb4t"/><path class="eqh-51n9p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:house-wifi"} {...others} />);
}

export default Component;
