import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/aksadnb9b.css';
import '../../css/f/fs4yegjts.css';
import '../../css/c/cvmmm9bwf.css';
import '../../css/i/iba2fzb0j.css';
import '../../css/j/j-tltzbxu.css';
import '../../css/o/o5jxa6blx.css';
import '../../css/f/flg71iluz.css';
import '../../css/e/e2l6s2bdm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="aksadnb9b"/><path class="fs4yegjts wm-k"/><path class="cvmmm9bwf wm-k"/><path class="iba2fzb0j wm-a"/><path class="j-tltzbxu wm-a"/><path class="o5jxa6blx wm-a"/><path class="flg71iluz wm-a"/><path class="e2l6s2bdm wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:spider-web"} {...others} />);
}

export default Component;
