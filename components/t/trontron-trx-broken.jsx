import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/z0s7sac7a.css';
import '../../css/o/or_c0nbgk.css';
import '../../css/f/fsyc94bfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="z0s7sac7a"/><path class="or_c0nbgk"/><path class="fsyc94bfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trontron-trx-broken"} {...others} />);
}

export default Component;
