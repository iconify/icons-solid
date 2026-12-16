import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/gk26fvt2o.css';
import '../../css/s/s2euzkb9q.css';
import '../../css/j/jfdcwie-x.css';
import '../../css/s/snxa7sbkz.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="gk26fvt2o"/><path class="s2euzkb9q wm-shine"/><path class="jfdcwie-x wm-k"/><path class="snxa7sbkz wm-a"/><path class="i49wp7b0m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bug"} {...others} />);
}

export default Component;
