import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/waqedgb8p.css';
import '../../css/z/zavmsebqk.css';
import '../../css/i/ildjkqhzm.css';
import '../../css/d/dwhx3db6r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="waqedgb8p"/><path class="zavmsebqk"/><path class="ildjkqhzm"/><path class="dwhx3db6r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:carousel"} {...others} />);
}

export default Component;
