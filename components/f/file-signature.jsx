import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j47t9ib-f.css';
import '../../css/h/h79d4zn_g.css';
import '../../css/d/d3l8glf1v.css';
import '../../css/d/d2h0h1b6p.css';
import '../../css/h/h0-1hubrv.css';
import '../../css/c/cpvqe_r8c.css';
import '../../css/g/gwj64bl5p.css';
import '../../css/y/yzquq6-dl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j47t9ib-f wm-shadow"/><path class="h79d4zn_g wm-k"/><path class="d3l8glf1v wm-k"/><path class="d2h0h1b6p wm-k"/><path class="h0-1hubrv wm-k"/><path class="cpvqe_r8c wm-k"/><path class="gwj64bl5p wm-shine"/><path class="wm-a yzquq6-dl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:file-signature"} {...others} />);
}

export default Component;
