import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g3bd6ccny.css';
import '../../css/b/birsl5vxv.css';
import '../../css/s/sr7ctg7zt.css';
import '../../css/c/csj6j6pyp.css';
import '../../css/v/vdg34eb_o.css';
import '../../css/x/xdwecybfz.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="g3bd6ccny"/><path class="birsl5vxv"/><path class="sr7ctg7zt"/><path class="csj6j6pyp"/><path class="vdg34eb_o"/><path class="xdwecybfz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bq-se-1x1"} {...others} />);
}

export default Component;
