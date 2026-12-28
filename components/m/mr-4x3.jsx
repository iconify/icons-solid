import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mftew__1g.css';
import '../../css/d/dbhru-m6t.css';
import '../../css/f/fs4xfcb-d.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="mftew__1g"/><path class="dbhru-m6t"/><path class="fs4xfcb-d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mr-4x3"} {...others} />);
}

export default Component;
