import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ir6tsac-k.css';
import '../../css/a/ahxtg7bti.css';
import '../../css/c/c-ra9vb9p.css';
import '../../css/u/umxw7zo2w.css';
import '../../css/z/zp6dq3bpe.css';
import '../../css/a/aem-mdgao.css';
import '../../css/b/b00huqbtp.css';
import '../../css/e/encqa_bpx.css';
import '../../css/j/jdja3cbno.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ir6tsac-k wm-shadow"/><path class="ahxtg7bti wm-shadow"/><path class="c-ra9vb9p"/><path class="umxw7zo2w"/><path class="zp6dq3bpe"/><path class="aem-mdgao"/><path class="b00huqbtp wm-shine"/><path class="encqa_bpx wm-shine"/><path class="jdja3cbno"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:arrow-big-left"} {...others} />);
}

export default Component;
