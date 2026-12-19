import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fk1441u4a.css';
import '../../css/d/dfkn0fbue.css';
import '../../css/t/t-g0yibba.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fk1441u4a"/><path class="dfkn0fbue"/><path class="t-g0yibba"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-item-outline"} {...others} />);
}

export default Component;
