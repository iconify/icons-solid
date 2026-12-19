import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hzo300btg.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/o/ouucciodx.css';
import '../../css/h/hthqqd2bk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hzo300btg"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="ouucciodx"/><path class="hthqqd2bk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-tick-2"} {...others} />);
}

export default Component;
