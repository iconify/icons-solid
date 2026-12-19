import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wu38ahk4p.css';
import '../../css/a/aazffkb2f.css';
import '../../css/c/c8dx89btv.css';
import '../../css/o/ojv6y_9yi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wu38ahk4p"/><path class="aazffkb2f"/><path class="c8dx89btv"/><path class="ojv6y_9yi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-start-twotone"} {...others} />);
}

export default Component;
