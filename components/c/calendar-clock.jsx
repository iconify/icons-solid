import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/ahu-acb5b.css';
import '../../css/n/n9-hux23b.css';
import '../../css/g/gg6lb3n4l.css';
import '../../css/q/qw60_592s.css';
import '../../css/t/tod5lgbrf.css';
import '../../css/n/n367kidil.css';
import '../../css/h/hnda3fbzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ahu-acb5b"/><path class="n9-hux23b wm-s"/><path class="gg6lb3n4l wm-shine"/><path class="qw60_592s wm-k"/><path class="tod5lgbrf wm-a"/><path class="n367kidil wm-s"/><path class="hnda3fbzn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:calendar-clock"} {...others} />);
}

export default Component;
