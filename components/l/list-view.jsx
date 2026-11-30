import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yht_00byp.css';
import '../../css/i/i2f1zovrh.css';
import '../../css/y/y1ym69b1w.css';
import '../../css/p/pgxxhv3vh.css';
import '../../css/v/vighxrvnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="yht_00byp"/><path class="i2f1zovrh"/><path class="y1ym69b1w"/><path class="pgxxhv3vh"/><path class="vighxrvnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list-view"} {...others} />);
}

export default Component;
