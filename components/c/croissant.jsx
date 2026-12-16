import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j4fs14bkv.css';
import '../../css/a/az2h8kbtf.css';
import '../../css/x/xu6ugfz1d.css';
import '../../css/y/ytf4nhgqt.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="j4fs14bkv"/><path class="az2h8kbtf wm-shine"/><path class="wm-k xu6ugfz1d"/><path class="wm-a ytf4nhgqt"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:croissant"} {...others} />);
}

export default Component;
