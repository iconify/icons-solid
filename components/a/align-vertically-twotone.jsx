import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q--ab44qw.css';
import '../../css/x/xddxg9qxd.css';
import '../../css/p/p2yja5d2y.css';
import '../../css/s/s8vv-fssa.css';
import '../../css/t/t9ltz_7ux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q--ab44qw"/><path class="xddxg9qxd"/><path class="p2yja5d2y"/><path class="s8vv-fssa"/><path class="t9ltz_7ux"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-vertically-twotone"} {...others} />);
}

export default Component;
