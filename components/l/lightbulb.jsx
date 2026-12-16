import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dzt98ybil.css';
import '../../css/d/dtfbu57zw.css';
import '../../css/p/pzdqsybkx.css';
import '../../css/h/h4c2o7kao.css';
import '../../css/h/hjjydqbeo.css';
import '../../css/j/jr5jsbgyw.css';
import '../../css/s/s_7o2s3ul.css';
import '../../css/w/w6d7dy5kp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dzt98ybil"/><path class="dtfbu57zw"/><path class="pzdqsybkx wm-shine"/><path class="h4c2o7kao wm-k"/><path class="hjjydqbeo wm-a"/><path class="jr5jsbgyw"/><path class="s_7o2s3ul"/><path class="w6d7dy5kp wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lightbulb"} {...others} />);
}

export default Component;
