import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gofy04-hp.css';
import '../../css/d/dh9pp7bpz.css';
import '../../css/n/nn_blf4fg.css';
import '../../css/x/xp8_f49ct.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="gofy04-hp"/><path class="dh9pp7bpz"/><path class="nn_blf4fg"/><path class="xp8_f49ct"/><path class="sul8xtbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:hashtag-square"} {...others} />);
}

export default Component;
