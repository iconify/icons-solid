import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/r4vyndb6j.css';
import '../../css/b/bk_4t-11u.css';
import '../../css/o/od2rfnbhy.css';
import '../../css/u/ucibssboj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="r4vyndb6j"/><path class="bk_4t-11u"/><path class="od2rfnbhy"/><path class="ucibssboj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rectangle-ellipsis"} {...others} />);
}

export default Component;
