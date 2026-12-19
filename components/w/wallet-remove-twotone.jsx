import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3tfl8wit.css';
import '../../css/a/a5vjyt5_e.css';
import '../../css/r/r-7vfe2by.css';
import '../../css/v/v6gj7fbjk.css';
import '../../css/w/w2kxx7bko.css';
import '../../css/o/o4_5-ju6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l3tfl8wit"/><path class="a5vjyt5_e"/><path class="r-7vfe2by"/><path class="v6gj7fbjk"/><path class="w2kxx7bko"/><path class="o4_5-ju6b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-remove-twotone"} {...others} />);
}

export default Component;
