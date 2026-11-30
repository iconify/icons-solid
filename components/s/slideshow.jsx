import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/ymbi-ykti.css';
import '../../css/n/nyhcvibqs.css';
import '../../css/l/lr2nqd3ts.css';
import '../../css/w/wbmzfobkk.css';
import '../../css/i/i9s5vg7pn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ymbi-ykti"/><path class="nyhcvibqs"/><path class="lr2nqd3ts"/><path class="wbmzfobkk"/><path class="i9s5vg7pn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:slideshow"} {...others} />);
}

export default Component;
