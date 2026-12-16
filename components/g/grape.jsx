import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/w9rkhebuc.css';
import '../../css/u/u40f3fd6m.css';
import '../../css/o/om6vdbb4c.css';
import '../../css/m/m8sqorv8z.css';
import '../../css/p/pn7ub8beq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="w9rkhebuc"/><path class="u40f3fd6m wm-shine"/><path class="om6vdbb4c wm-k"/><path class="m8sqorv8z wm-a"/><path class="pn7ub8beq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:grape"} {...others} />);
}

export default Component;
