import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wtloudwuf.css';
import '../../css/h/htu-loo8d.css';
import '../../css/b/byh_0yb5r.css';
import '../../css/e/ebl6d7yuk.css';
import '../../css/g/g8n191bla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wtloudwuf"/><path class="htu-loo8d wm-shine"/><path class="byh_0yb5r wm-k"/><path class="ebl6d7yuk wm-a"/><path class="g8n191bla wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:gamepad"} {...others} />);
}

export default Component;
