import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jo0sq20sg.css';
import '../../css/c/cseo9q__p.css';
import '../../css/j/jmxriibhj.css';
import '../../css/f/fz10_wc0r.css';
import '../../css/v/vc0axfo5k.css';
import '../../css/p/pbcc6q0ah.css';
import '../../css/c/c1lh_jb5u.css';
import '../../css/s/sl4a9uq5p.css';
import '../../css/q/qtbfbx-ys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jo0sq20sg"/><path class="cseo9q__p"/><path class="jmxriibhj"/><path class="fz10_wc0r wm-shine"/><path class="vc0axfo5k wm-k"/><path class="pbcc6q0ah wm-a"/><path class="c1lh_jb5u"/><path class="sl4a9uq5p"/><path class="qtbfbx-ys wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:images"} {...others} />);
}

export default Component;
