import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pyuzrz26e.css';
import '../../css/o/o2wwkpb7j.css';
import '../../css/y/ykfnksvts.css';
import '../../css/a/arze1acmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pyuzrz26e"/><path class="o2wwkpb7j wm-shine"/><path class="wm-k ykfnksvts"/><path class="arze1acmj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cow"} {...others} />);
}

export default Component;
