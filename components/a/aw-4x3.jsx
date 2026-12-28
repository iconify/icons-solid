import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e-9k9pbrf.css';
import '../../css/v/vtwvhibkv.css';
import '../../css/e/e8keyhe8b.css';
import '../../css/g/gpptmnb4p.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="e-9k9pbrf"/><path class="vtwvhibkv"/><path class="e8keyhe8b"/><path class="gpptmnb4p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:aw-4x3"} {...others} />);
}

export default Component;
