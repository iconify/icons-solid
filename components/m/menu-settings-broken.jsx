import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/ynq19259f.css';
import '../../css/d/d4xhs7bby.css';
import '../../css/b/bbzwvw-ud.css';
import '../../css/i/ibqy8xoph.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ynq19259f"/><path class="d4xhs7bby"/><path class="bbzwvw-ud"/><path class="ibqy8xoph"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu-settings-broken"} {...others} />);
}

export default Component;
