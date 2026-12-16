import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/du2yrbv0o.css';
import '../../css/r/r1ovhlbtf.css';
import '../../css/s/s6hztnhpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="du2yrbv0o wm-k"/><path class="r1ovhlbtf wm-a"/><path class="s6hztnhpp wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:sort-alpha"} {...others} />);
}

export default Component;
