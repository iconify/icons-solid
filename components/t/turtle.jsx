import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/x/xljxcs8gi.css';
import '../../css/j/jfnwovwwb.css';
import '../../css/f/fje4ybbkk.css';
import '../../css/f/fpb12m68j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGYWWvgdUH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="xljxcs8gi"/></mask></defs><g mask="url(#SVGYWWvgdUH)"><path class="jfnwovwwb"/></g><g mask="url(#SVGYWWvgdUH)"><path class="fje4ybbkk"/></g><path class="fpb12m68j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:turtle"} {...others} />);
}

export default Component;
