import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/d7qifnbpj.css';
import '../../css/n/n4cr08byd.css';
import '../../css/j/j9ycnz_5z.css';
import '../../css/h/hesrgibuq.css';
import '../../css/e/e6sbi_bxf.css';
import '../../css/o/o0fid8bia.css';
import '../../css/c/cez16kbkv.css';
import '../../css/i/int6wzbwp.css';
import '../../css/h/hwrhv-teb.css';
import '../../css/u/u1gbs9u-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="d7qifnbpj"/><path class="n4cr08byd"/><path class="j9ycnz_5z"/><path class="hesrgibuq"/><path class="e6sbi_bxf"/></g><path class="o0fid8bia"/><path class="cez16kbkv"/><path class="int6wzbwp"/><path class="hwrhv-teb"/><path class="u1gbs9u-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:keyboard-duotone"} {...others} />);
}

export default Component;
