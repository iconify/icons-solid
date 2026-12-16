import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xnua-lujq.css';
import '../../css/v/vye5r2uhf.css';
import '../../css/c/cerp886bk.css';
import '../../css/d/dw5j3db_c.css';
import '../../css/t/tflaytkpi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k xnua-lujq"/><path class="vye5r2uhf wm-k"/><path class="cerp886bk wm-k"/><path class="dw5j3db_c wm-s"/><path class="tflaytkpi wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:rakhi"} {...others} />);
}

export default Component;
