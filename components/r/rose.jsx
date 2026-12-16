import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fsy463l9m.css';
import '../../css/i/iw8xvmzyv.css';
import '../../css/o/o3hfuvbbg.css';
import '../../css/c/cc7jlhb_z.css';
import '../../css/u/ugzrm7bka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fsy463l9m"/><path class="iw8xvmzyv wm-shine"/><path class="o3hfuvbbg wm-k"/><path class="cc7jlhb_z wm-a"/><path class="ugzrm7bka wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:rose"} {...others} />);
}

export default Component;
