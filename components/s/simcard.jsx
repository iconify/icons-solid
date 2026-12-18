import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rani9crjk.css';
import '../../css/h/hqlerabsn.css';
import '../../css/l/l8f8nkbah.css';
import '../../css/h/hzn9f5b5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="rani9crjk"/><path class="hqlerabsn"/><path class="l8f8nkbah"/><path class="hzn9f5b5t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:simcard"} {...others} />);
}

export default Component;
