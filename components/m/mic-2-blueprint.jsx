import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/y/yn9ttacqq.css';
import '../../css/c/cz19dhuzs.css';
import '../../css/a/aok9cl56j.css';
import '../../css/u/uq15oihif.css';
import '../../css/f/frka6km4d.css';
import '../../css/j/j73o9ccbl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco yn9ttacqq"/><path class="cz19dhuzs wm-deco"/><path class="aok9cl56j wm-deco"/><path class="uq15oihif wm-k"/><path class="frka6km4d wm-a"/><path class="j73o9ccbl wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mic-2-blueprint"} {...others} />);
}

export default Component;
