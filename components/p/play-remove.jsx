import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciyv5-mdf.css';
import '../../css/e/ee7k38byb.css';
import '../../css/u/uj--bbbgm.css';
import '../../css/x/xcsm60brv.css';
import '../../css/i/imi5iyxrc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ciyv5-mdf"/><path class="ee7k38byb"/><path class="uj--bbbgm"/><path class="xcsm60brv"/><path class="imi5iyxrc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-remove"} {...others} />);
}

export default Component;
