import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/w2i6b53ls.css';
import '../../css/g/gl4oxsgtk.css';
import '../../css/e/eeadinbyy.css';
import '../../css/z/zhvknfbyv.css';
import '../../css/r/rcrla2beq.css';
import '../../css/s/s1wv97bdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="w2i6b53ls wm-shadow"/><path class="gl4oxsgtk wm-shadow"/><path class="eeadinbyy"/><path class="zhvknfbyv"/><path class="rcrla2beq"/><path class="s1wv97bdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:candy-bucket"} {...others} />);
}

export default Component;
